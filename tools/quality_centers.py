"""Phase 7. Rebuild current centers without changing the pre-pilot reference."""

import audit_national as audit

ROOT = audit.ROOT / "quality"


def centers():
    ROOT.mkdir(exist_ok=True)
    original = audit.ROOT
    try:
        audit.ROOT = ROOT
        audit.current()
        audit.production()
        audit.core()
    finally:
        audit.ROOT = original


if __name__ == "__main__":
    centers()
