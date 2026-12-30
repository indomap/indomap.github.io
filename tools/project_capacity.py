"""Project the additional Pages payload from the national and regional audits."""

import argparse
import csv
import sys
from collections import Counter
from pathlib import Path


def read(name):
    with Path(name).open(encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


def project(stage):
    stages = {
        "lampung-riau": ("docs/capacity.csv", (486, 28, 36)),
        "sumatra": ("docs/capacity-sumatra.csv", (360, 154, 28)),
        "kalimantan": ("docs/capacity-kalimantan.csv", (304, 210, 23)),
        "sulawesi": ("docs/capacity-sulawesi.csv", (223, 291, 17)),
        "maluku-papua": ("docs/capacity-maluku-papua.csv", (160, 354, 9)),
        "bali-nusa-tenggara": ("docs/capacity-bali-nusa-tenggara.csv", (119, 395, 6)),
    }
    inventory_path, expected = stages[stage]
    inventory = read(inventory_path)
    current = sum(int(r["published_bytes"]) for r in inventory)
    gaps = Counter()
    done = {("north-sumatra", "medan")}
    previous = None
    for name, (path, _) in stages.items():
        observed = read(f"docs/overture-{name}.csv")
        done.update((r["province"], r["slug"]) for r in observed)
        if name == stage:
            break
        previous = path
    remaining = 0
    for row in read("docs/overture-kota.csv"):
        if (row["province"], row["slug"]) in done:
            continue
        gaps[row["province"]] += int(row["gap_20m"])
        remaining += 1
    if (remaining, len(done), len(gaps)) != expected:
        raise ValueError("Check ADM2 coverage and previously enriched regions")

    # Bali and Nusa Tenggara already have a separate rural building layer.
    # Keep the previous stage's estimate for Java instead of extrapolating
    # from a handful of additions and changes to the site version stamps.
    measured = current
    if stage == "bali-nusa-tenggara":
        observed = read("docs/overture-maluku-papua.csv")
        measured = sum(int(r["published_bytes"]) for r in read(previous))
        previous = stages["sulawesi"][0]

    # Exclude pilots already enriched before the measured stage.
    sample = [r for r in observed if r["slug"] not in {"medan", "pekanbaru", "regency-lampung-tengah"}]
    added = sum(int(r["added"]) for r in sample)
    rate = added / sum(int(r["before20"]) for r in sample)
    # Historical increase in published size, including overview/index changes.
    if previous:
        baseline = sum(int(r["published_bytes"]) for r in read(previous))
        cost = (measured - baseline) / added
    else:
        cost = (792276559 - 772264747) / added
    print(
        f"Base {current}, gaps {sum(gaps.values())}, rate {rate:.5f}, "
        f"bytes/building {cost:.3f}",
        file=sys.stderr,
    )
    for factor in (0.8, 1, 1.2):
        total = current + round(sum(gaps.values()) * rate * cost * factor)
        print(f"{factor:.0%} of projected growth: {total:,} bytes", file=sys.stderr)
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(["province", "gap20", "buildings", "extra_bytes"])
    for province, gap in gaps.most_common():
        writer.writerow([province, gap, round(gap * rate), round(gap * rate * cost)])


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.set_defaults(stage="lampung-riau")
    area = parser.add_mutually_exclusive_group()
    area.add_argument("--sumatra", dest="stage", action="store_const", const="sumatra")
    area.add_argument("--kalimantan", dest="stage", action="store_const", const="kalimantan")
    area.add_argument("--sulawesi", dest="stage", action="store_const", const="sulawesi")
    area.add_argument("--maluku-papua", dest="stage", action="store_const", const="maluku-papua")
    area.add_argument("--bali-nusa-tenggara", dest="stage", action="store_const", const="bali-nusa-tenggara")
    project(parser.parse_args().stage)
