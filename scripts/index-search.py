"""Build Pagefind's static index and vocabulary for matching and spelling suggestions."""

from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import unicodedata


class PageWords(HTMLParser):
    def __init__(self, words):
        super().__init__()
        self.words = words
        self.in_content = False
        self.skip_text = False

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.in_content = "data-pagefind-body" in dict(attrs)
        if tag in ("script", "style"):
            self.skip_text = True

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_content = False
        if tag in ("script", "style"):
            self.skip_text = False

    def handle_data(self, text):
        if self.in_content and not self.skip_text:
            normalized = unicodedata.normalize("NFD", text.lower())
            normalized = "".join(char for char in normalized if not unicodedata.combining(char))
            self.words.update(re.findall(r"\b[a-z][a-z_]*\b", normalized))


public = Path("public")
subprocess.run(["npx", "--yes", "pagefind@1.6.0", "--site", str(public)], check=True)
words = Counter()
for page in sorted(public.rglob("index.html")):
    parser = PageWords(words)
    parser.feed(page.read_text(encoding="utf-8"))
    parser.close()

if not words:
    raise SystemExit("No searchable page content found. Run zola build first.")
(public / "pagefind/words.txt").write_text(
    "\n".join(word for word, count in words.most_common()), encoding="utf-8"
)
