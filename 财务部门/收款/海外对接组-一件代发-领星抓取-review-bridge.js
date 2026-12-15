/**
 * 一件代发 · 领星抓取：橙色序号 → 弹窗看 PRD 摘要，可跳转功能说明全文
 */
(function () {
  var scriptEl = document.currentScript;
  var scriptBase = (function () {
    if (!scriptEl || !scriptEl.src) return "";
    return scriptEl.src.replace(/[^/]+$/, "");
  })();

  function loadScript(src, cb) {
    var s = document.createElement("script");
    s.src = (scriptBase || "") + src;
    s.onload = cb;
    s.onerror = cb;
    document.head.appendChild(s);
  }

  function injectStyle() {
    if (document.getElementById("o2o-review-style")) return;
    var st = document.createElement("style");
    st.id = "o2o-review-style";
    st.textContent =
      ".review-pin{display:inline-flex;align-items:center;justify-content:center;" +
      "min-width:18px;height:18px;padding:0 5px;margin-left:6px;border:none;border-radius:50%;" +
      "background:#ff8a00;color:#fff;font-size:11px;font-weight:700;line-height:1;cursor:pointer;" +
      "vertical-align:middle;box-shadow:0 1px 3px rgba(0,0,0,.12);flex:none}" +
      ".review-pin:hover{filter:brightness(1.06)}" +
      ".filters .field{position:relative}" +
      ".status-tabs button .review-pin{margin-left:4px}" +
      ".acts .review-pin{margin-left:6px}" +
      "th .review-pin{margin-left:4px}" +
      "#o2oPointDialog{border:0;border-radius:10px;padding:0;width:min(520px,92vw);" +
      "max-height:min(80vh,640px);box-shadow:0 16px 60px #0003;margin:auto;background:#fff;" +
      "color:#111;font:13px/1.55 \"Microsoft YaHei\",\"PingFang SC\",sans-serif}" +
      "#o2oPointDialog::backdrop{background:rgba(15,23,42,.35)}" +
      ".o2o-point-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;" +
      "padding:16px 18px 12px;border-bottom:1px solid #e2e8f0}" +
      ".o2o-point-hd h2{margin:0;font-size:16px;line-height:1.4;flex:1}" +
      "#o2oPointClose{flex-shrink:0;padding:6px 12px;border:1px solid #2a6bbd;border-radius:4px;" +
      "background:#fff;color:#2a6bbd;font:inherit;cursor:pointer}" +
      ".o2o-point-bd{padding:12px 18px 18px;overflow:auto;max-height:calc(80vh - 72px)}" +
      ".o2o-pin-no{display:inline-flex;align-items:center;justify-content:center;min-width:22px;" +
      "height:22px;border-radius:50%;background:#ff8a00;color:#fff;font-size:12px;font-weight:700;" +
      "margin-right:8px;vertical-align:middle}" +
      ".o2o-kind{color:#2a6bbd;background:#eff6ff;padding:3px 8px;display:inline-block;" +
      "border-radius:4px;font-size:11px;margin-bottom:8px}" +
      ".o2o-sum{margin:0 0 10px;font-size:13px;color:#475569;line-height:1.6}" +
      ".o2o-detail{display:grid;grid-template-columns:52px 1fr;gap:4px 8px;margin:6px 0;" +
      "font-size:13px;line-height:1.65}" +
      ".o2o-detail b{color:#64748b;font-weight:600}" +
      ".o2o-detail p{margin:0}" +
      ".o2o-links{margin-top:14px;display:flex;flex-wrap:wrap;gap:8px}" +
      ".o2o-links a{display:inline-flex;align-items:center;height:28px;padding:0 12px;" +
      "border:1px solid #91caff;border-radius:4px;background:#e6f4ff;color:#0958d9;" +
      "font-size:12px;font-weight:700;text-decoration:none}" +
      ".o2o-links a:hover{background:#bae0ff}";
    document.head.appendChild(st);
  }

  function findPoint(id) {
    var pts = window.O2O_REVIEW_POINTS || [];
    for (var i = 0; i < pts.length; i++) if (pts[i].id === id) return pts[i];
    return null;
  }

  function ensureDialog() {
    var dlg = document.getElementById("o2oPointDialog");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "o2oPointDialog";
    dlg.innerHTML =
      '<div class="o2o-point-hd"><h2 id="o2oPointTitle"></h2>' +
      '<button type="button" id="o2oPointClose">关闭</button></div>' +
      '<div class="o2o-point-bd" id="o2oPointBody"></div>';
    document.body.appendChild(dlg);
    document.getElementById("o2oPointClose").onclick = function () {
      if (typeof dlg.close === "function") dlg.close();
      else dlg.removeAttribute("open");
    };
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) {
        if (typeof dlg.close === "function") dlg.close();
        else dlg.removeAttribute("open");
      }
    });
    return dlg;
  }

  var labels = ["为啥做", "页面上", "系统里"];

  function openPoint(id) {
    var p = findPoint(id);
    var feat = window.O2O_FEATURE || {};
    var dlg = ensureDialog();
    var title = document.getElementById("o2oPointTitle");
    var body = document.getElementById("o2oPointBody");
    var prd = feat.prd || "海外对接组-一件代发-领星抓取-交互PRD.html";
    var checklist = feat.checklist || "海外对接组-一件代发-领星抓取-交互清单.html";
    var flow = feat.flow || "海外对接组-一件代发-领星抓取-流程图.html";
    if (!p) {
      title.innerHTML = '<span class="o2o-pin-no">·</span>' + (feat.title || "一件代发");
      body.innerHTML =
        '<div class="o2o-kind">功能总述</div>' +
        '<p class="o2o-sum">' + (feat.summary || "") + "</p>" +
        '<div class="o2o-links">' +
        '<a href="' + prd + '" target="_blank" rel="noopener">打开功能说明</a>' +
        '<a href="' + checklist + '" target="_blank" rel="noopener">交互清单</a>' +
        '<a href="' + flow + '" target="_blank" rel="noopener">流程图</a></div>';
    } else {
      var href = prd + (p.prdAnchor || "");
      title.innerHTML = '<span class="o2o-pin-no">' + (p.pin || "") + "</span>" + p.title;
      body.innerHTML =
        '<div class="o2o-kind">' + (p.kind || "") + "</div>" +
        '<p class="o2o-sum">' + (p.summary || "") + "</p>" +
        labels.map(function (k, i) {
          return '<div class="o2o-detail"><b>' + k + "</b><p>" + ((p.body && p.body[i]) || "—") + "</p></div>";
        }).join("") +
        '<div class="o2o-links">' +
        '<a href="' + href + '" target="_blank" rel="noopener">查看功能说明对应章节</a>' +
        '<a href="' + checklist + '" target="_blank" rel="noopener">交互清单</a>' +
        '<a href="' + flow + '" target="_blank" rel="noopener">流程图</a></div>';
    }
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  window.o2oOpenPrd = openPoint;

  function makePin(n, id) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "review-pin";
    b.textContent = String(n);
    b.title = "点序号查看 PRD";
    b.setAttribute("data-prd", id);
    b.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      openPoint(id);
    });
    return b;
  }

  function appendPin(host, n, id) {
    if (!host || host.querySelector('.review-pin[data-prd="' + id + '"]')) return;
    host.appendChild(makePin(n, id));
  }

  function wire() {
    injectStyle();
    // 1 筛区：在筛区容器左上挂序号
    var filters = document.querySelector(".filters");
    if (filters && !filters.querySelector('.review-pin[data-prd="filters"]')) {
      var pinHost = document.createElement("span");
      pinHost.style.cssText = "position:absolute;left:8px;top:8px;z-index:2";
      filters.style.position = "relative";
      filters.style.paddingLeft = "34px";
      filters.insertBefore(pinHost, filters.firstChild);
      appendPin(pinHost, 1, "filters");
    }
    // 2/3 页签
    var tabs = document.querySelectorAll("#listTabs button[data-tab]");
    tabs.forEach(function (btn) {
      var tab = btn.getAttribute("data-tab");
      if (tab === "captured") appendPin(btn, 2, "tab-captured");
      if (tab === "ordered") appendPin(btn, 3, "tab-ordered");
    });
    // 4 列表：挂在「序号」表头（点开列表 PRD）
    var thSeq = document.getElementById("thSeq");
    if (thSeq) appendPin(thSeq, 4, "list");
  }

  function run() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", wire);
    } else {
      wire();
    }
  }

  if (window.O2O_REVIEW_POINTS) run();
  else loadScript("海外对接组-一件代发-领星抓取-review-points.js", run);
})();
