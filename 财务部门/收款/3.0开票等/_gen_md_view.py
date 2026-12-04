# -*- coding: utf-8 -*-
"""把同目录 md 包成可浏览器打开的阅读页（内嵌原文 + marked 渲染，本地 file:// 可用）。"""
from pathlib import Path
import html
import re

ROOT = Path(__file__).resolve().parent

DOCS = [
    {
        "md": "报关直付抵扣-PRD-20261203.md",
        "html": "报关直付抵扣-PRD-20261203.html",
        "title": "报关直付抵扣 PRD",
        "nav": "抵扣PRD",
    },
    {
        "md": "报关抵扣-应付应收字段取值说明-20261203.md",
        "html": "报关抵扣-应付应收字段取值说明-20261203.html",
        "title": "报关抵扣 · 应付应收字段取值说明",
        "nav": "字段取值",
    },
    {
        "md": "客户管理-优化方案-20261202.md",
        "html": "客户管理-优化方案-20261202.html",
        "title": "客户管理(3) · 优化方案",
        "nav": "客户方案",
    },
    {
        "md": "报关直付抵扣-原型改造方案-20261202.md",
        "html": "报关直付抵扣-原型改造方案-20261202.html",
        "title": "报关直付抵扣 · 原型改造方案",
        "nav": "抵扣方案",
    },
]

TEMPLATE = """<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <script src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
  <style>
    :root {{
      --bg: #f3f5f8; --card: #fff; --line: #e7eaee; --text: #1f2937; --sub: #667085;
      --primary: #1677ff; --accent: #003a8c;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0; background: var(--bg); color: var(--text);
      font: 14px/1.7 "Microsoft YaHei", "PingFang SC", "Segoe UI", Arial, sans-serif;
    }}
    .bar {{
      position: sticky; top: 0; z-index: 9; display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
      padding: 8px 14px; background: #163b63; color: #fff; font-size: 12px;
    }}
    .bar a {{ color: #fff; text-decoration: none; }}
    .bar a:hover {{ text-decoration: underline; }}
    .bar .src {{ margin-left: auto; opacity: .85; }}
    .wrap {{ max-width: 980px; margin: 0 auto; padding: 18px 14px 48px; }}
    .card {{
      background: var(--card); border: 1px solid var(--line); border-radius: 12px;
      padding: 22px 26px; box-shadow: 0 2px 10px rgba(15,23,42,.04);
    }}
    .md h1 {{ margin: 0 0 12px; font-size: 24px; color: var(--accent); }}
    .md h2 {{
      margin: 28px 0 10px; padding-bottom: 6px; border-bottom: 1px solid var(--line);
      font-size: 18px; color: var(--accent);
    }}
    .md h3 {{ margin: 18px 0 8px; font-size: 15px; }}
    .md p, .md li {{ color: #243447; }}
    .md blockquote {{
      margin: 12px 0; padding: 10px 14px; border-left: 4px solid #91caff;
      background: #e6f4ff; color: #0958d9; border-radius: 0 6px 6px 0;
    }}
    .md code {{
      font-family: Consolas, "Courier New", monospace; font-size: 12.5px;
      background: #f5f7fa; border: 1px solid #e8eef5; border-radius: 3px; padding: 0 4px;
    }}
    .md pre {{
      overflow: auto; padding: 12px 14px; border-radius: 8px; background: #0f172a; color: #e2e8f0;
    }}
    .md pre code {{ background: none; border: 0; color: inherit; padding: 0; }}
    .md table {{ width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13px; }}
    .md th, .md td {{ border: 1px solid var(--line); padding: 8px 10px; text-align: left; vertical-align: top; }}
    .md th {{ background: #f8fafc; color: #475467; }}
    .md hr {{ border: 0; border-top: 1px solid var(--line); margin: 24px 0; }}
    .foot {{ text-align: center; margin-top: 14px; color: var(--sub); font-size: 11px; }}
    @media (max-width: 720px) {{ .card {{ padding: 16px; }} .md table {{ display: block; overflow: auto; }} }}
  </style>
</head>
<body>
  <div class="bar">
    <a href="./3.0-模块导航.html">← 3.0导航</a>
    · <a href="./财务3.0-业务签字清单.html">签字清单</a>
    · <a href="./付款管理-报关抵扣导入-MVP.html">付款管理</a>
    · <a href="./收款管理-自动核销与人工核销-MVP.html">收款管理</a>
    <span class="src">源文件：{md_name}</span>
  </div>
  <main class="wrap">
    <article class="card md" id="content">加载中…</article>
    <p class="foot">{title} · 由 md 自动生成阅读页 · 改 md 后运行 _gen_md_view.py 刷新</p>
  </main>
  <textarea id="raw" hidden>{escaped}</textarea>
  <script>
    (function () {{
      var raw = document.getElementById('raw').value;
      var el = document.getElementById('content');
      try {{
        if (window.marked) {{
          marked.setOptions({{ gfm: true, breaks: false }});
          el.innerHTML = marked.parse(raw);
        }} else {{
          el.innerHTML = '<pre style="white-space:pre-wrap;margin:0">' + raw.replace(/[&<>]/g, function (c) {{
            return ({{'&':'&amp;','<':'&lt;','>':'&gt;'}})[c];
          }}) + '</pre>';
        }}
      }} catch (e) {{
        el.textContent = '渲染失败：' + e.message;
      }}
    }})();
  </script>
</body>
</html>
"""


def main():
    for doc in DOCS:
        md_path = ROOT / doc["md"]
        if not md_path.exists():
            print("skip missing", doc["md"])
            continue
        text = md_path.read_text(encoding="utf-8")
        # Keep markdown intact inside textarea; escape HTML specials only
        escaped = html.escape(text)
        out = TEMPLATE.format(
            title=doc["title"],
            md_name=doc["md"],
            escaped=escaped,
        )
        (ROOT / doc["html"]).write_text(out, encoding="utf-8")
        print("wrote", doc["html"])


if __name__ == "__main__":
    main()
