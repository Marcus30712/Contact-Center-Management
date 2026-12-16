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
import contextlib
import random
import shutil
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
    parser.add_argument("--id", action="append", default=[], help="one question, as <course>:<question id> (repeat for more); filmed whatever --course says")
    parser.add_argument("--count", type=positive, default=1, help="how many to film from --course (default 1); --id questions come on top")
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

    class QuietServer(http.server.ThreadingHTTPServer):
        def handle_error(self, request, client_address):
            pass  # the browser closing mid-download is not news

    server = QuietServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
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
        if card in picked:
            continue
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


def exit_code(args, cards, made, notes):
    """0 only when everything asked for was there and, unless listing, was filmed."""
    if notes or not cards:
        return 1
    if not args.list and len(made) < len(cards):
        return 1
    return 0


def ffmpeg_command(part):
    return ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
            "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(part)]


def encode(frames, final, command=None):
    """Feed JPEG frames to the encoder and move the finished file to `final`.

    Returns (True, None), or (False, reason) with no half-written file and no
    encoder left running, so one bad card never stops the rest of the run.
    """
    part = final.with_name(f"{final.stem}.part.mp4")
    encoder = subprocess.Popen(command or ffmpeg_command(part), stdin=subprocess.PIPE)
    reason = None
    try:
        for jpeg in frames:
            encoder.stdin.write(jpeg)
        encoder.stdin.close()
        code = encoder.wait(timeout=60)
        if code != 0:
            reason = f"encoder exit {code}"
    except Exception as error:  # a dead encoder, a page that stopped answering, a stuck encoder
        reason = str(error) or type(error).__name__
        encoder.kill()
        with contextlib.suppress(Exception):
            encoder.stdin.close()
        encoder.wait()
        if encoder.returncode not in (0, -9) and "Broken pipe" in reason:
            reason = f"encoder exit {encoder.returncode}"
    if reason:
        part.unlink(missing_ok=True)
        return False, reason
    part.replace(final)
    return True, None


def film(page, base, card, lang, out):
    """One video. Returns its path, or None with the reason printed."""
    final = out / f"shorts-{card.replace(':', '-')}-{lang}.mp4"

    def frames():
        for frame in range(FPS * SECONDS):
            page.evaluate(f"shortsRender({frame / FPS})")
            yield page.screenshot(type="jpeg", quality=92)

    try:
        page.goto(f"{base}?film=1&lang={lang}&id={card}")
        page.wait_for_function("window.shortsReady === true")
        page.evaluate("document.fonts.ready")
        page.evaluate("shortsRender(8.5)")
        problems = page.evaluate("shortsProblems()")
    except Exception as error:
        print(f"failed {card}: {error}")
        return None
    if problems:
        print(f"skipped {card}: {'; '.join(problems)}")
        return None
    ok, reason = encode(frames(), final)
    if not ok:
        print(f"failed {card}: {reason}")
        return None
    return final


def main(argv=None):
    args = parse(argv)
    if not args.list and not shutil.which("ffmpeg"):
        print("ffmpeg is not installed; it is needed to make the videos", file=sys.stderr)
        return 1
    if args.count != 1 and not args.course:
        print("--count only applies to --course; filming the --id questions")
    from playwright.sync_api import sync_playwright  # after parse, so --help needs no browser

    server, base = serve()
    made = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            # No offline worker: it would start downloading the whole site behind the filming.
            page = browser.new_context(viewport={"width": WIDTH, "height": HEIGHT}, service_workers="block").new_page()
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
    return exit_code(args, cards, made, notes)


if __name__ == "__main__":
    sys.exit(main())
