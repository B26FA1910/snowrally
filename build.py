"""Join src/ into one page: python3 build.py  ->  public/index.html

This build is for a public website. Online rooms need the claude.ai page, so the Online button is left out here.
"""
import glob

HEAD = """<meta name="description" content="Snow Rally: a 3D winter rally game in the browser. 8 tracks, 4 classes, turbo and drifting.">
<meta name="theme-color" content="#0a1018">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta property="og:title" content="Snow Rally // Procedural">
<meta property="og:description" content="A 3D winter rally game in the browser.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23ff7a1a'/%3E%3Crect x='11' y='15' width='42' height='34' rx='5' fill='%23f6f8f9'/%3E%3Ctext x='32' y='41' font-family='Helvetica,Arial,sans-serif' font-weight='800' font-size='25' text-anchor='middle' fill='%2310161d'%3E56%3C/text%3E%3C/svg%3E">
"""

def one(text, old, new):
    assert text.count(old) == 1, old
    return text.replace(old, new)

game = "\n".join(open(p, encoding="utf-8").read().rstrip() for p in sorted(glob.glob("src/[0-9]*.js")))
page = open("src/00-page.html", encoding="utf-8").read()
page = one(page, '<meta name="viewport"', HEAD + '<meta name="viewport"')
game = one(game, "$('bOn').hidden=inRoom()", "$('bOn').hidden=true")
# three.js is served from this site, so the game does not depend on another server
game = one(game, "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js", "./three-0.160.0.module.min.js")
page = one(page, "/*GAME*/", game)
open("public/index.html", "w", encoding="utf-8").write(page)
print("public/index.html", len(page.encode()), "bytes")
