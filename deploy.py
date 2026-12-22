# -*- coding: utf-8 -*-
"""把 pump-academy 推送到 GitHub Pages（https://1154538623-blip.github.io/pump-academy/）。

用法（在 pump-academy 目录下）：
    python deploy.py                 # 提交当前所有改动并推送
    python deploy.py "更新说明"       # 自定义提交信息

令牌从 Windows 凭据管理器读取（gh:github.com:1154538623-blip），不落盘、不打印。
"""
import base64
import ctypes
import subprocess
import sys
from ctypes import wintypes

import os
HERE = os.path.dirname(os.path.abspath(__file__))
msg = sys.argv[1] if len(sys.argv) > 1 else "更新泵识学院站点"


def read_token() -> str:
    advapi = ctypes.windll.advapi32

    class CRED(ctypes.Structure):
        _fields_ = [
            ("flags", wintypes.DWORD), ("type", wintypes.DWORD),
            ("targetName", wintypes.LPWSTR), ("comment", wintypes.LPWSTR),
            ("lastWritten", wintypes.FILETIME),
            ("credentialBlobSize", wintypes.DWORD),
            ("credentialBlob", ctypes.POINTER(ctypes.c_byte)),
            ("persist", wintypes.DWORD), ("attributeCount", wintypes.DWORD),
            ("attributes", ctypes.c_void_p),
            ("targetAlias", wintypes.LPWSTR), ("userName", wintypes.LPWSTR),
        ]

    advapi.CredReadW.argtypes = [wintypes.LPCWSTR, wintypes.DWORD, wintypes.DWORD,
                                 ctypes.POINTER(ctypes.POINTER(CRED))]
    advapi.CredReadW.restype = wintypes.BOOL
    for target in ("gh:github.com:1154538623-blip", "gh:github.com"):
        pcr = ctypes.POINTER(CRED)()
        if not advapi.CredReadW(target, 1, 0, ctypes.byref(pcr)):
            continue
        cred = pcr.contents
        blob = bytes(bytearray(cred.credentialBlob[:cred.credentialBlobSize]))
        raw = blob.decode("utf-8", "ignore").strip("\x00").strip()
        tok = raw if (len(raw) >= 20 and raw.isprintable()) else blob.decode("utf-16-le", "ignore").strip("\x00").strip()
        if len(tok) >= 20:
            return tok
    raise SystemExit("未找到 GitHub 凭据（gh:github.com:1154538623-blip）")


def run(cmd: str) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, cwd=HERE, shell=True, capture_output=True, text=True)


tok = read_token()
basic = base64.b64encode(("x-access-token:" + tok).encode()).decode()

r = run("git add -A")
r = run('git commit -m "' + msg.replace('"', "'") + '"')
if r.returncode == 0:
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else "committed")
else:
    print("no new changes to commit")

for attempt in range(1, 4):
    r = run('git -c http.extraHeader="AUTHORIZATION: basic ' + basic + '" push origin main')
    if r.returncode == 0:
        print("pushed -> https://1154538623-blip.github.io/pump-academy/")
        break
    print("push attempt", attempt, "failed:", (r.stdout + r.stderr).strip()[-200:])
else:
    sys.exit("push failed after 3 attempts")
