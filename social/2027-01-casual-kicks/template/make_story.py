"""Make a weekly "Kick tomorrow" Story video for a given Saturday.

Usage (from this folder):  python3 make_story.py "Feb 6" ../story-fri-feb05.mp4
Needs: pip install playwright && playwright install chromium; ffmpeg.
"""
import subprocess, sys, pathlib
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).parent.resolve()
date, out = sys.argv[1], sys.argv[2]
html = (here / "story.html").read_text()
html = html.replace("<div class=tag>Saturday</div>", f"<div class=tag>Sat, {date}</div>").replace("<small>[DATE]</small>", f"<small>{date}</small>")
page = here / "_story_tmp.html"; page.write_text(html)
bg = here / "_story_bg.png"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto(page.as_uri()); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(1000); pg.screenshot(path=str(bg))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-loop", "1", "-i", str(bg), "-i", str(here / "kick-clip.mov"), "-loop", "1", "-i", str(here / "V1-mask.png"),
    "-filter_complex", "[1:v]scale=341:454,fps=30,format=rgba[vid];[2:v]format=gray,scale=341:454[m];[vid][m]alphamerge[vm];[0:v][vm]overlay=60:660:shortest=1,format=yuv420p[o]",
    "-map", "[o]", "-map", "1:a?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-c:a", "aac", "-movflags", "+faststart", "-t", "12.2", out], check=True)
page.unlink(); bg.unlink()
print("Made", out)
