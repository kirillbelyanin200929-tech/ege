#!/usr/bin/env python3
"""Проверка видео YouTube из data/web.js через oEmbed.

Запуск из корня репозитория:  python tools/check_videos.py
200 — ок, 401 — встраивание запрещено, 403 — приватное, 400/404 — не существует.
Печатает только проблемные ссылки; код выхода 1, если такие есть.
"""
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB_JS = ROOT / "data" / "web.js"

STATUS = {
    401: "встраивание запрещено (поставь noembed)",
    403: "приватное",
    400: "не существует",
    404: "не существует",
}


def collect_urls(text):
    """Все ссылки YouTube: полные URL, ID из LESSON_VIDEO и из хелпера _v(…)."""
    urls = set()
    for m in re.finditer(r"https?://(?:www\.)?(?:youtube\.com|youtu\.be)/[^\s\"'<>]+", text):
        u = m.group(0)
        if "/@" in u or "/channel/" in u or "/results" in u:
            continue  # каналы и поиск oEmbed не проверяет
        urls.add(u)
    # LESSON_VIDEO: "предмет.урок": ["Название", "ID"(, 1)]
    for m in re.finditer(r'"\w+\.\w+"\s*:\s*\[\s*"[^"]*"\s*,\s*"([A-Za-z0-9_-]{11})"', text):
        urls.add("https://www.youtube.com/watch?v=" + m.group(1))
    # WEB через хелпер: _v("Название", "ID", …)
    for m in re.finditer(r'_v\(\s*"[^"]*"\s*,\s*"([A-Za-z0-9_-]{11})"', text):
        urls.add("https://www.youtube.com/watch?v=" + m.group(1))
    return sorted(urls)


def check(url):
    q = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(url, safe="")
    req = urllib.request.Request(q, headers={"User-Agent": "ege-video-check/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            json.load(r)
            return 200
    except urllib.error.HTTPError as e:
        return e.code
    except Exception as e:  # сеть, таймаут
        return str(e)


def main():
    text = WEB_JS.read_text(encoding="utf-8")
    urls = collect_urls(text)
    bad = []
    for i, u in enumerate(urls, 1):
        code = check(u)
        if code != 200:
            bad.append((u, code))
        time.sleep(0.1)
    print(f"Проверено ссылок: {len(urls)}, проблемных: {len(bad)}")
    for u, code in bad:
        print(f"  {code}  {STATUS.get(code, 'ошибка запроса') if isinstance(code, int) else 'ошибка: ' + code}  {u}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
