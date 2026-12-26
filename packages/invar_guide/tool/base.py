"""What the commands share. Python's own library only."""
import json, os, sys, tempfile
from pathlib import Path

GUIDE = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))  # packages/invar_guide of the invar-ui that is fetched
sys.path.append(GUIDE)
import ui

APP, PIONC = os.environ["INVAR_UI_APP"], os.environ["PIONC"]
GOT = json.loads(os.environ["INVAR_UI_GOT"])  # (`pionc fetch --json`)
DIRS = {p["name"]: p["dir"] for p in GOT["packages"]}
PACKAGES = {"desktop": "desktop", "phone": "mobile"}  # a half as a person names it: as its packages begin
MOST = 9500  # (no command prints more characters: what an agent is shown of a longer answer is cut in its middle)


def read(path):
    return Path(path).read_text("utf-8")


def write(path, text):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_bytes(text.encode())


def fail(words):
    print(words)
    sys.exit(1)


def halves(asked=None):
    """The halves an answer is for: the app's own; where there is no app the one asked for, else both."""
    here = [h for h, p in PACKAGES.items() if p + "_ui" in DIRS]
    return [asked] if asked in here else here[:1] if APP else here


def app():
    """The app's folder, its package's name and its half."""
    if not APP:
        fail("ui.py: there is no app here: no pion.toml with desktop_ui or mobile_ui in this folder or over it.\n"
             "Make one: python3 ui.py new my-app --desktop   (or --phone)")
    name = read(os.path.join(APP, "pion.toml")).partition('name = "')[2].partition('"')[0]
    return APP, name, halves()[0]


def pin(name, at="", got=GOT):
    """What the pion.toml in `at` says of the package `name`: it comes from where the library itself does, or Invar's `ui`; "" if Invar has none."""
    dirs, gits = {p["name"]: p["dir"] for p in got["packages"]}, {g["name"]: g for g in got["git"]}
    beside = ("desktop_ui", "mobile_ui") if name.startswith(("desktop_", "mobile_", "invar_")) else ("ui",)
    like = next(n for n in dirs if n in beside)
    folder = os.path.join(os.path.dirname(dirs[like]), name)
    # The wasm32 host is outside Invar's native workspace. Pin it beside ui even before the first web build fetches it.
    source = gits.get("ui" if name == "host_web" else name)
    if like == "ui" and not source and not os.path.isdir(folder):  # (Pion may have fetched no more of Invar than is needed: its own list has the rest)
        whole = os.path.join(os.path.dirname(os.path.dirname(folder)), "pion.toml")
        if not os.path.isfile(whole) or f'"packages/{name}"' not in read(whole):
            return ""
    if g := source or gits.get(like):
        return '{ git = "%s", rev = "%s", subdir = "%s/%s" }' % (g["git"], g["rev"], g["subdir"].rpartition("/")[0], name)
    return '{ path = "%s" }' % (os.path.relpath(folder, at) if at else folder).replace("\\", "/")


def cache():
    """Some agents may write in the project alone: then what Pion compiles is kept there, and what it fetched is read where it is."""
    home = os.environ.get("PION_DEP_CACHE_DIR") or os.path.join(os.environ.get("XDG_CACHE_HOME") or os.path.expanduser("~/.cache"), "pion")
    try:
        os.makedirs(home, exist_ok=True)
        tempfile.TemporaryFile(dir=home).close()
    except OSError:
        if APP and "PION_CACHE_DIR" not in os.environ:
            os.environ.update(PION_DEP_CACHE_DIR=home, PION_CACHE_DIR=os.path.join(APP, "build", "pion"))
