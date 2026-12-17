"""Build the demo-only GoDaddy cPanel ZIP from a reviewed AMB checkout.
Run python3 tools/godaddy.py at the repository root with Node 20+ and Git.
Extract into an empty web root only. No DNS changes, payments or paid files.
"""
from pathlib import Path
from subprocess import check_output, run
from zipfile import ZipFile, ZIP_DEFLATED
import json

run(["node","check.mjs"],check=True)
paths=check_output(["git","ls-files","-z","public"]).decode().strip("\0").split("\0")
old=b"https://acemybusiness.github.io/AMB/public/"
target=b"https://acemybusiness.app/"
dest=Path("AMB-GoDaddy-Demos.zip")
if dest.exists():
    raise FileExistsError("Move the previous ZIP to a safe location first.")
with ZipFile(dest,"x",ZIP_DEFLATED) as z:
    for name in paths:
        p=Path(name)
        if p.is_symlink() or not p.resolve().is_relative_to(Path("public").resolve()) or p.suffix not in {".html",".js",".css",".webp",".png",".svg",".json",".ttf",".txt",".jpg"}:
            raise ValueError(name)
        data=p.read_bytes()
        if p.suffix in {".html",".css",".js",".json"}:
            data=data.replace(old,target)
        z.writestr(p.relative_to("public").as_posix(),data)
    z.writestr(".htaccess", """DirectoryIndex index.html
<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "no-referrer"
Header always set X-Frame-Options "SAMEORIGIN"
</IfModule>
""")
with ZipFile(dest) as z:
    assert z.testzip() is None
    assert "index.html" in z.namelist()
    for item in json.loads(z.read("catalog.json")):
        if item["demo_enabled"]:
            folder=item.get("app_path") or "pick-a-square/"
            assert b"../index.html" in z.read(folder+"index.html"), folder
    print(len(z.namelist()),"files verified")
