"""Film the shorts page into 10-second vertical videos (1080x1920, 30 fps, no sound).

Run from anywhere; --course or --id is required, so a course that has not been
reviewed yet is never filmed by accident:

    python3 tools/shorts_film.py --course agent --count 5 --lang ko
    python3 tools/shorts_film.py --id agent:attendance-q2 --lang en
    python3 tools/shorts_film.py --list --course agent --lang ko

The page (shorts/?film=1) draws any second on request, so every frame is asked
for by its time and the video is exactly what the page shows.
Design: docs/superpowers/specs/2026-12-17-shorts-design.md
"""
import argparse
import functools
import http.server
import pathlib
import random
import subprocess
import sys
import threading

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_OUT = ROOT / "tools" / "scripts" / "out" / "shorts"
FPS, SECONDS, WIDTH, HEIGHT = 30, 10, 1080, 1920
CARDS = """async (lang) => {
  const m = await import('./model.js');
  const c = await import('../shared/courses.js');
  return { courses: Object.keys(c.COURSE_INFO), cards: m.allCards(c.COURSE_INFO, lang).map((x) => ({ id: x.id, course: x.courseId, prompt: x.prompt })) };
}"""


def positive(text):
    value = int(text)
    if value < 1:
        raise argparse.ArgumentTypeError("must be 1 or more")
    return value


def parse(argv):
    parser = argparse.ArgumentParser(description="Film 10-second shorts from the checkpoint questions.")
    parser.add_argument("--course", action="append", default=[], help="course to draw from, e.g. agent (repeat for more)")
    parser.add_argument("--id", action="append", default=[], help="one question, as <course>:<question id> (repeat for more)")
    parser.add_argument("--count", type=positive, default=1, help="how many to film from --course (default 1)")
    parser.add_argument("--lang", choices=("ko", "en"), default="ko", help="language (default ko)")
    parser.add_argument("--seed", type=int, default=None, help="same seed, same picks")
    parser.add_argument("--out", type=pathlib.Path, default=DEFAULT_OUT, help=f"folder for the videos (default {DEFAULT_OUT.relative_to(ROOT)})")
    parser.add_argument("--list", action="store_true", help="only list the questions that fit; film nothing")
    args = parser.parse_args(argv)
    if not args.course and not args.id:
        parser.error("give --course or --id: only courses whose content review is done should be filmed")
    return args


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_address[1]}/shorts/"


def choose(args, found):
    """The card ids to film, and notes about anything asked for that is not there."""
    notes = []
    by_id = {c["id"]: c for c in found["cards"]}
    for course in args.course:
        if course not in found["courses"]:
            notes.append(f"no such course: {course} (courses: {', '.join(found['courses'])})")
    picked = []
    for card in args.id:
        if card in by_id:
            picked.append(card)
        else:
            notes.append(f"skipped {card}: not a question that fits in {args.lang}")
    pool = [c["id"] for c in found["cards"] if c["course"] in args.course and c["id"] not in picked]
    if args.list:
        return picked + pool, notes
    if args.course:
        if args.count > len(pool):
            notes.append(f"asked for {args.count}, but only {len(pool)} fit in {args.lang}")
        picked += random.Random(args.seed).sample(pool, min(args.count, len(pool)))
    return picked, notes


def film(page, base, card, lang, out):
    """One video. Returns its path, or None with the reason printed."""
    page.goto(f"{base}?film=1&lang={lang}&id={card}")
    page.wait_for_function("window.shortsReady === true")
    page.evaluate("document.fonts.ready")
    page.evaluate("shortsRender(8.5)")
    problems = page.evaluate("shortsProblems()")
    if problems:
        print(f"skipped {card}: {'; '.join(problems)}")
        return None
    final = out / f"shorts-{card.replace(':', '-')}-{lang}.mp4"
    part = out / f"{final.stem}.part.mp4"
    encoder = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
         "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(part)],
        stdin=subprocess.PIPE,
    )
    try:
        for frame in range(FPS * SECONDS):
            page.evaluate(f"shortsRender({frame / FPS})")
            encoder.stdin.write(page.screenshot(type="jpeg", quality=92))
    finally:
        encoder.stdin.close()
        code = encoder.wait()
    if code != 0:
        part.unlink(missing_ok=True)
        print(f"failed {card}: ffmpeg exit {code}")
        return None
    part.replace(final)
    return final


def main(argv=None):
    args = parse(argv)
    from playwright.sync_api import sync_playwright  # after parse, so --help needs no browser

    server, base = serve()
    made = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT})
            page.goto(f"{base}?film=1&lang={args.lang}")
            page.wait_for_function("window.shortsReady === true")
            found = page.evaluate(CARDS, args.lang)
            cards, notes = choose(args, found)
            for note in notes:
                print(note)
            if args.list:
                prompts = {c["id"]: c["prompt"] for c in found["cards"]}
                for card in cards:
                    print(f"{card}\t{prompts[card]}")
                print(f"{len(cards)} fit in {args.lang}")
            else:
                args.out.mkdir(parents=True, exist_ok=True)
                for card in cards:
                    path = film(page, base, card, args.lang, args.out)
                    if path:
                        made.append(path)
                        print(path)
            browser.close()
    finally:
        server.shutdown()
    if not args.list:
        print(f"{len(made)} of {len(cards)} filmed")
        if len(made) < len(cards) or not cards or notes:
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
