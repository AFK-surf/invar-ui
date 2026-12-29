"""Reads scripts/icon_logos.txt: the marks of companies and products, kept as their owners draw them."""
from pathlib import Path

LIST = Path(__file__).resolve().parent/"icon_logos.txt"


def read(text):
    """The outline of each mark by its name. A row that is not understood is an error, never left out."""
    marks = {}
    for at, line in enumerate(text.splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        row = line.split(None, 2)
        if len(row) != 3 or not row[0].endswith("-logo") or row[0] in marks or row[2][0] not in "Mm":
            raise ValueError(f"{LIST.name}:{at}: `{line[:60]}` is not `name-logo  source  path`, or is there twice")
        marks[row[0]] = row[2]
    return marks


LOGOS = read(LIST.read_text())
