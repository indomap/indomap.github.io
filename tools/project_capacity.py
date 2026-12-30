"""Project the additional Pages payload from the national and stage 4 audits."""

import csv
import sys
from collections import Counter
from pathlib import Path


def read(name):
    with Path(name).open(encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


def project():
    inventory = read("docs/capacity.csv")
    current = sum(int(r["published_bytes"]) for r in inventory)
    gaps = Counter()
    observed = read("docs/overture-lampung-riau.csv")
    done = {(r["province"], r["slug"]) for r in observed}
    done.add(("north-sumatra", "medan"))
    remaining = 0
    for row in read("docs/overture-kota.csv"):
        if (row["province"], row["slug"]) in done:
            continue
        gaps[row["province"]] += int(row["gap_20m"])
        remaining += 1
    if remaining != 486 or len(done) != 28 or len(gaps) != 36:
        raise ValueError("Check ADM2 coverage and previously enriched regions")

    # Exclude both pilots, already enriched at the start of stage 4.
    sample = [r for r in observed if int(r["added"])]
    added = sum(int(r["added"]) for r in sample)
    rate = added / sum(int(r["before20"]) for r in sample)
    # Historical increase in published size, including overview/index changes.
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
    project()
