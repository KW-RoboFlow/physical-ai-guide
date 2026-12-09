"""docs/*.md -> web/guide/*.html

The landing page (web/index.html) is hand-built; every guide page is built from the markdown in docs/,
so the team edits only markdown. Run from the repository root:  python tools/build_guide.py
"""
import html
import pathlib
import re
import shutil

import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "web" / "guide"

# (title in the sidebar, source path) — None as path starts a group heading
NAV = [
    ("가이드 홈", "index.md"),
    ("1. 상황별 목차", "situations.md"),
    ("2. 질문 양식", "question-template.md"),
    ("강의 개념별 질문 예시", "lecture-questions.md"),
    ("3. 검증 기준과 장비 수칙", "verification.md"),
    ("4. 물리 점검 체크리스트", "physical-checklist.md"),
    ("5. 실패와 정정 사례", None),
    ("사례 모음", "cases/index.md"),
    ("사례 1 라벨링 도구 구현", "cases/labeling-tool.md"),
    ("사례 2 모방학습 개념 설명", "cases/imitation-learning.md"),
    ("사례 3 라즈베리파이 접속, 핀 오류", "cases/raspberry-pi.md"),
    ("사례 4 긴 대화의 문장 붕괴", "cases/long-context.md"),
    ("사례 5 상단 카메라 인식 실패", "cases/csi-camera.md"),
    ("사례 6 로봇팔 안전 범위", "cases/dofbot-safety.md"),
    ("6. 부록", None),
    ("실습 기록 양식", "appendix/record-form.md"),
    ("도구별 비교 기록", "appendix/tool-comparison.md"),
    ("전문가 자문 요약", "appendix/expert-advice.md"),
    ("참고문헌", "appendix/references.md"),
    ("변경 이력", "appendix/changelog.md"),
    ("만든 사람들", "about.md"),
]

EXTENSIONS = [
    "admonition", "attr_list", "md_in_html", "tables", "toc",
    "pymdownx.details", "pymdownx.superfences", "pymdownx.tasklist",
]
EXT_CONFIG = {
    "toc": {"permalink": False},
    "pymdownx.tasklist": {"custom_checkbox": True},
    "pymdownx.superfences": {"custom_fences": [{
        "name": "mermaid", "class": "mermaid",
        "format": lambda src, *a, **k: f'<pre class="mermaid">{html.escape(src)}</pre>',
    }]},
}

PAGE = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} Physical AI 실습 AI 활용 가이드</title>
<meta name="description" content="Physical AI 실습에서 AI 답변을 강의자료, 공식 문서, 실제 기기로 확인하는 방법. {title}.">
<meta name="theme-color" content="#f6f3ee">
<link rel="icon" href="{root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="{root}guide/guide.css">
</head>
<body>
<a class="skip" href="#content">본문으로 건너뛰기</a>
<header class="top">
  <div class="top__in">
    <a class="logo" href="{root}index.html">RoboFlow</a>
    <span class="top__title">Physical AI 실습 AI 활용 가이드</span>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="side">목차</button>
  </div>
</header>
<div class="layout">
  <nav class="side" id="side" aria-label="가이드 목차">
{nav}
  </nav>
  <main class="content" id="content">
{body}
    <footer class="pager">
{pager}
    </footer>
    <p class="edit"><a href="https://github.com/KW-RoboFlow/physical-ai-guide/edit/main/docs/{src}">이 페이지 고치기 (GitHub)</a></p>
  </main>
</div>
<script>
  const b = document.querySelector('.menu-btn'), s = document.getElementById('side');
  b.addEventListener('click', () => {{ const o = s.classList.toggle('is-open'); b.setAttribute('aria-expanded', o); }});
</script>
{mermaid}
</body>
</html>
"""

MERMAID = ('<script type="module">import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";'
           'mermaid.initialize({startOnLoad:true, theme:"neutral"});</script>')


def out_path(src: str) -> str:
    return src[:-3] + ".html"


def preprocess(text: str) -> str:
    text = re.sub(r":(?:material|octicons|fontawesome)-[a-z0-9-]+:\s*", "", text)   # theme icon shortcodes
    text = re.sub(r"\{\s*\.md-button\s*\}", '{: .button }', text)
    return text


def fix_links(body: str) -> str:
    # foo.md, foo.md#bar -> foo.html, foo.html#bar  (relative links only)
    return re.sub(r'href="(?!https?:|mailto:|#)([^"]*?)\.md(#[^"]*)?"',
                  lambda m: f'href="{m.group(1)}.html{m.group(2) or ""}"', body)


def build():
    pages = [(t, s) for t, s in NAV if s]
    if OUT.exists():
        for p in OUT.rglob("*.html"):
            p.unlink()
    OUT.mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / "tools" / "guide.css", OUT / "guide.css")
    (OUT / "assets").mkdir(exist_ok=True)
    for f in (DOCS / "assets").glob("*"):
        shutil.copy(f, OUT / "assets" / f.name)

    for i, (title, src) in enumerate(pages):
        depth = src.count("/")
        up = "../" * depth                      # to guide/
        root = "../" * (depth + 1)              # to web/
        md = markdown.Markdown(extensions=EXTENSIONS, extension_configs=EXT_CONFIG)
        body = fix_links(md.convert(preprocess((DOCS / src).read_text(encoding="utf-8"))))

        nav_lines = []
        for t, s in NAV:
            if s is None:
                nav_lines.append(f'    <p class="side__group">{t}</p>')
                continue
            cur = ' aria-current="page"' if s == src else ""
            nav_lines.append(f'    <a href="{up}{out_path(s)}"{cur}>{t}</a>')

        pager = []
        if i > 0:
            pt, ps = pages[i - 1]
            pager.append(f'      <a class="pager__prev" href="{up}{out_path(ps)}"><span>이전</span>{pt}</a>')
        if i < len(pages) - 1:
            nt, ns = pages[i + 1]
            pager.append(f'      <a class="pager__next" href="{up}{out_path(ns)}"><span>다음</span>{nt}</a>')

        page = PAGE.format(
            title=html.escape(title), root=root, nav="\n".join(nav_lines), body=body,
            pager="\n".join(pager), src=src, mermaid=MERMAID if 'class="mermaid"' in body else "",
        )
        dest = OUT / out_path(src)
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(page, encoding="utf-8")
    print(f"built {len(pages)} pages into {OUT}")


if __name__ == "__main__":
    build()
