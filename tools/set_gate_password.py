"""Set the course login: python tools/set_gate_password.py USER PASSWORD

Writes the SHA-256 of "USER:PASSWORD" into assets/gate.js. Obfuscation only:
the hash is public in the repo, so use a long passphrase and never reuse it.
"""

from __future__ import annotations

import hashlib
import re
import sys
from pathlib import Path

GATE = Path(__file__).resolve().parent.parent / "assets" / "gate.js"


def main() -> int:
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    digest = hashlib.sha256(f"{sys.argv[1]}:{sys.argv[2]}".encode()).hexdigest()
    text = GATE.read_text(encoding="utf-8")
    new = re.sub(r'(var HASH = ")[0-9a-f]*(")', rf"\g<1>{digest}\g<2>", text)
    GATE.write_text(new, encoding="utf-8")
    print(f"assets/gate.js updated ({digest[:12]}...)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
