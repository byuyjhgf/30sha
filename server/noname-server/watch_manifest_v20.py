#!/usr/bin/env python3
"""Watch the 6070 web root and refresh the v19 plain-v1 manifest after changes.

The APK checks the server manifest on every launch.  The manifest must change
whenever the authoritative web files change; otherwise the client would keep
seeing the old hash and never download the difference.  This watcher keeps the
manifest in sync without re-hashing the whole tree every minute.
"""
import os, subprocess, time, hashlib, json

ROOT = "/mnt/sdcard/WMX-1.11.6"
GEN = "/root/noname-server/gen_manifest_v20.py"
STATE = "/root/noname-server/.manifest-v19.state"
SKIP_TOP = {"apk", "download", "legacy2", "single-legacy", "online2", "image", "audio", "font", ".git"}


def fingerprint():
    h = hashlib.sha256()
    # Shared media and fonts
    for sub in ("image", "audio", "font"):
        base = os.path.join(ROOT, sub)
        if not os.path.isdir(base):
            continue
        for dp, dirs, fs in os.walk(base):
            dirs.sort(); fs.sort()
            for f in fs:
                p = os.path.join(dp, f)
                try: st = os.stat(p)
                except OSError: continue
                h.update(("%s\0%d\0%d\n" % (p, st.st_size, st.st_mtime_ns)).encode())
    # Legacy trees also participate in the authoritative manifest.
    for top in ("legacy2", "single-legacy"):
        base = os.path.join(ROOT, top)
        if not os.path.isdir(base):
            continue
        for dp, dirs, fs in os.walk(base):
            dirs.sort(); fs.sort()
            for f in fs:
                p = os.path.join(dp, f)
                try: st = os.stat(p)
                except OSError: continue
                h.update(("%s\0%d\0%d\n" % (p, st.st_size, st.st_mtime_ns)).encode())
    # Root HTML + new tree
    for name in ("launcher.html", "update.html"):
        p = os.path.join(ROOT, name)
        if os.path.isfile(p):
            st = os.stat(p); h.update(("%s\0%d\0%d\n" % (p, st.st_size, st.st_mtime_ns)).encode())
    for dp, dirs, fs in os.walk(ROOT):
        rel = os.path.relpath(dp, ROOT)
        if rel == ".":
            dirs[:] = [d for d in dirs if d not in SKIP_TOP]
        dirs[:] = [d for d in dirs if d != ".git" and (not d.startswith(".") or d == ".pnpm")]
        dirs.sort(); fs.sort()
        for f in fs:
            if f == "launcher.html" or f == "update.html": continue
            p = os.path.join(dp, f)
            try: st = os.stat(p)
            except OSError: continue
            h.update(("%s\0%d\0%d\n" % (p, st.st_size, st.st_mtime_ns)).encode())
    return h.hexdigest()


def main():
    last = ""
    if os.path.isfile(STATE):
        try: last = open(STATE).read().strip()
        except OSError: pass
    while True:
        try:
            cur = fingerprint()
            if cur != last:
                print(time.strftime("%F %T"), "change", cur[:16], flush=True)
                subprocess.run(["python3", GEN], cwd="/root/noname-server", check=True)
                open(STATE, "w").write(cur)
                last = cur
                print(time.strftime("%F %T"), "manifest updated", flush=True)
        except Exception as e:
            print(time.strftime("%F %T"), "ERROR", repr(e), flush=True)
        time.sleep(20)


if __name__ == "__main__":
    main()
