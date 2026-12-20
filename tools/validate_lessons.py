"""Checks every lesson against LESSON_SPEC.md. Run: python tools/validate_lessons.py
Reports lesson numbers and broken rules only, never what a lesson says."""
import json, re, sys
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent.parent / "lessons"
FIELDS = {
    "chapter": ["title"], "text": ["body"], "photo": ["src", "alt", "caption", "credit", "creditUrl", "licence"],
    "art": ["src", "alt", "caption"], "big": ["text"], "number": ["value", "label"], "fact": ["title", "body"],
    "steps": ["items"], "timeline": ["items"], "compare": ["title", "items"], "myth": ["myth", "truth"],
    "guess": ["question", "options", "answer", "reveal"], "recap": ["items"],
}
ITEMS = {"steps": ["title", "body"], "timeline": ["when", "what"], "compare": ["label", "value", "display"]}
LICENCE = re.compile(r"public domain|^pd\b|cc0|^cc by(-sa)? \d", re.I)


def words(x):
    if isinstance(x, str):
        return len(re.sub(r"<[^>]+>", " ", x).split())
    if isinstance(x, list):
        return sum(words(i) for i in x)
    if isinstance(x, dict):
        return sum(words(v) for k, v in x.items() if k not in ("type", "src", "alt", "credit", "creditUrl", "licence"))
    return 0


def luminance(hexcolor):
    parts = [int(hexcolor[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in parts]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def check_quiz(quiz, story, bad):
    if story and not 10 <= len(quiz) <= 12:
        bad(f"{len(quiz)} quiz questions, needs 10 to 12")
    for q in quiz:
        if len(q.get("options", [])) != 3 or q.get("answer") not in (0, 1, 2) or not q.get("explanation"):
            bad("a quiz question needs 3 options, an answer from 0 to 2, and an explanation")
    # A WhatsApp message can hold one question plus the explanation of the question before it
    longest = max((len(q.get("question", "") + "".join(q.get("options", []))) for q in quiz), default=0)
    if longest + max((len(q.get("explanation", "")) for q in quiz), default=0) > 800:
        bad("quiz text is too long for WhatsApp")
    places = [q.get("answer") for q in quiz]
    if len(places) > 2 and max(places.count(p) for p in places) > max(len(places) * 0.6, 2):
        bad("too many quiz answers are in the same position")


def check_html(html, bad):
    if re.sub(r"</?(p|ul|li|b)>", "", html).count("<"):
        bad("text uses HTML other than p, ul, li and b")


def check_story(lesson, folder, bad):
    for f in ("intro", "accent", "hero"):
        if not lesson.get(f):
            bad(f"missing {f}")
    src = lesson.get("source") or {}
    if not src.get("name") or not str(src.get("url", "")).startswith("https://"):
        bad("missing a source name or https address")
    for f, ok, why in (("color", lambda v: 1.05 / (v + 0.05) >= 4.5, "white text is hard to read on color"),
                       ("accent", lambda v: (v + 0.05) / 0.06 >= 7, "dark text is hard to read on accent")):
        v = lesson.get(f) or ""
        if not re.fullmatch(r"#[0-9a-fA-F]{6}", v):
            bad(f"{f} must look like #0e7490")
        elif not ok(luminance(v)):
            bad(why)

    story, used, photos, arts = lesson["story"], set(), 0, 0

    def picture(p, kind):
        name = p.get("src", "")
        path = folder / name
        used.add(name)
        if not p.get("alt"):
            bad(f"picture {name} has no alt text")
        if not name or not path.is_file():
            return bad(f"picture {name or '(blank)'} is missing from {folder.name}")
        if kind == "photo":
            if path.suffix != ".jpg" or path.read_bytes()[:2] != b"\xff\xd8":
                bad(f"{name} must be a real .jpg")
            if path.stat().st_size > 400_000:
                bad(f"{name} is over 400 KB")
            if not p.get("credit") or not str(p.get("creditUrl", "")).startswith("https://") or not LICENCE.search(p.get("licence", "")):
                bad(f"{name} needs a credit, an https link and a free licence")
        else:
            text = path.read_text(encoding="utf-8")
            try:
                ElementTree.fromstring(text)
            except ElementTree.ParseError:
                bad(f"{name} is not valid SVG")
            if path.suffix != ".svg" or re.search(r"<script|<foreignObject|<image|\son\w+=|href=[\"'](?!#)", text):
                bad(f"{name} must be a plain SVG with no scripts or links")
            small = [s for s in re.findall(r"font-size[=:]\s*[\"']?([\d.]+)", text) if float(s) < 28]
            if small:
                bad(f"{name} has labels that are too small to read on a phone")

    if lesson.get("hero"):
        photos += 1
        picture(lesson["hero"], "photo")
    for i, b in enumerate(story):
        kind = b.get("type")
        if kind not in FIELDS:
            bad(f"block {i + 1} has an unknown type")
            continue
        for f in FIELDS[kind]:
            if b.get(f) in (None, "", []):
                bad(f"block {i + 1} ({kind}) is missing {f}")
        for item in b.get("items", []) if kind in ITEMS else []:
            for f in ITEMS[kind]:
                if item.get(f) in (None, ""):
                    bad(f"block {i + 1} ({kind}) has an item missing {f}")
            if kind == "compare" and not isinstance(item.get("value"), (int, float)):
                bad(f"block {i + 1} (compare) needs number values")
            if item.get("src"):
                arts += 1
                picture(item, "art")
        if kind == "photo":
            photos += 1
            picture(b, "photo")
        if kind == "art":
            arts += 1
            picture(b, "art")
        if kind in ("text", "fact"):
            check_html(b.get("body", ""), bad)
        if kind == "text":
            if words(b.get("body", "")) > 90:
                bad(f"block {i + 1} has more than 90 words of text")
            if i and story[i - 1].get("type") == "text":
                bad(f"blocks {i} and {i + 1} are both plain text")
        if kind == "guess" and not (2 <= len(b.get("options", [])) <= 4 and b.get("answer") in range(len(b.get("options", [])))):
            bad(f"block {i + 1} (guess) needs 2 to 4 options and a valid answer")

    kinds = [b.get("type") for b in story]
    if kinds[-1:] != ["recap"] or kinds.count("recap") != 1 or len(story[-1].get("items", [])) != 4:
        bad("the story must end with one recap of 4 points")
    if not 5 <= kinds.count("chapter") <= 8:
        bad(f"{kinds.count('chapter')} chapters, needs 5 to 8")
    if photos < 4:
        bad(f"{photos} photos, needs at least 4")
    if arts < 4:
        bad(f"{arts} illustrations, needs at least 4")
    if kinds.count("guess") < 2:
        bad("needs at least 2 guess blocks")
    if len(set(kinds)) < 6:
        bad("needs at least 6 kinds of block")
    total = words(story)
    if not 900 <= total <= 1600:
        bad(f"{total} words, needs 900 to 1,600")
    extra = {p.name for p in folder.glob("*")} - used if folder.is_dir() else set()
    if extra:
        bad(f"unused files in media: {', '.join(sorted(extra))}")


def main():
    count = json.loads((ROOT / "index.json").read_text(encoding="utf-8"))["count"]
    files = sorted(ROOT.glob("[0-9][0-9][0-9][0-9].json"))
    failed, old, ids = 0, 0, {}
    numbers = [int(f.stem) for f in files]
    if numbers != list(range(1, len(files) + 1)) or count > len(files):
        failed += 1
        print("FAIL  lesson numbers have a gap, or index.json counts too many")
    for f in files:
        problems = []
        try:
            lesson = json.loads(f.read_text(encoding="utf-8"))
            for k in ("id", "number", "subject", "color", "title", "minutes", "quiz"):
                if lesson.get(k) in (None, "", []):
                    problems.append(f"missing {k}")
            if lesson.get("number") != int(f.stem):
                problems.append("number does not match the file name")
            if lesson.get("id") in ids:
                problems.append(f"same id as lesson {ids[lesson['id']]}")
            ids[lesson.get("id")] = f.stem
            check_quiz(lesson.get("quiz", []), bool(lesson.get("story")), problems.append)
            if lesson.get("story"):
                check_story(lesson, ROOT / "media" / f.stem, problems.append)
            else:
                old += 1
        except (ValueError, KeyError, TypeError, AttributeError) as e:
            problems.append(f"could not be read ({type(e).__name__})")
        if problems:
            failed += 1
            print(f"FAIL  lesson {f.stem}: " + "; ".join(problems))
    print(f"{len(files)} lessons checked, {failed} with problems, {old} still in the old card style.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
