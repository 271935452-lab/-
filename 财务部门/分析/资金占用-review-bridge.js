/**
 * 资金占用 · 交互说明：仅「本期」挂「5」徽章；现网列/改名筛选项不标。
 * 点「5」打开方案口径。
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
    if (document.getElementById("cap-occ-review-style")) return;
    var st = document.createElement("style");
    st.id = "cap-occ-review-style";
    st.textContent =
      ".mk.v5,.tag-new.prd-btn,.prd-btn{" +
      "cursor:pointer;user-select:none}" +
      ".mk.v5:hover,.prd-btn:hover{filter:brightness(.96)}" +
      "#capOccPointDialog{border:0;border-radius:10px;padding:0;width:min(520px,92vw);" +
      "max-height:min(80vh,640px);box-shadow:0 16px 60px #0003;margin:auto;background:#fff;" +
      "color:#111;font:13px/1.55 \"Microsoft YaHei\",\"PingFang SC\",sans-serif}" +
      "#capOccPointDialog::backdrop{background:rgba(15,23,42,.35)}" +
      ".cap-point-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;" +
      "padding:16px 18px 12px;border-bottom:1px solid #e2e8f0}" +
      ".cap-point-hd h2{margin:0;font-size:16px;line-height:1.4;flex:1}" +
      "#capOccPointClose{flex-shrink:0;padding:6px 12px;border:1px solid #2a6bbd;border-radius:4px;" +
      "background:#fff;color:#2a6bbd;font:inherit;cursor:pointer}" +
      ".cap-point-bd{padding:12px 18px 18px;overflow:auto;max-height:calc(80vh - 72px)}" +
      ".cap-flow{margin:8px 0 12px;padding:10px 12px;background:#f8fafc;border:1px solid #e7eaee;border-radius:8px;" +
      "font:12px/1.55 Consolas,'SF Mono',monospace;white-space:pre-wrap;color:#334155}" +
      ".cap-pin-no{display:inline-flex;align-items:center;justify-content:center;min-width:22px;" +
      "height:22px;border-radius:50%;background:#ff8a00;color:#fff;font-size:12px;font-weight:700;" +
      "margin-right:8px;vertical-align:middle}" +
      ".cap-kind{color:#2a6bbd;background:#eff6ff;padding:3px 8px;display:inline-block;" +
      "border-radius:4px;font-size:11px;margin-bottom:8px}" +
      ".cap-sum{margin:0 0 10px;font-size:13px;color:#475569;line-height:1.6}" +
      ".cap-detail{display:grid;grid-template-columns:52px 1fr;gap:4px 8px;margin:6px 0;" +
      "font-size:13px;line-height:1.65}" +
      ".cap-detail b{color:#64748b;font-weight:600}" +
      ".cap-detail p{margin:0}" +
      ".cap-src{margin-top:12px;font-size:11px;color:#94a3b8}";
    document.head.appendChild(st);
  }

  function findPoint(id) {
    var pts = window.CAP_OCC_REVIEW_POINTS || [];
    for (var i = 0; i < pts.length; i++) if (pts[i].id === id) return pts[i];
    return null;
  }

  function ensureDialog() {
    var dlg = document.getElementById("capOccPointDialog");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "capOccPointDialog";
    dlg.innerHTML =
      '<div class="cap-point-hd"><h2 id="capOccPointTitle"></h2>' +
      '<button type="button" id="capOccPointClose">关闭</button></div>' +
      '<div class="cap-point-bd" id="capOccPointBody"></div>';
    document.body.appendChild(dlg);
    document.getElementById("capOccPointClose").onclick = function () {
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
    var feat = window.CAP_OCC_FEATURE || {};
    var dlg = ensureDialog();
    var title = document.getElementById("capOccPointTitle");
    var body = document.getElementById("capOccPointBody");
    if (!p) {
      title.innerHTML = '<span class="cap-pin-no">5</span>' + (feat.title || "资金占用");
      body.innerHTML =
        '<div class="cap-kind">方案总述</div>' +
        '<p class="cap-sum">' + (feat.summary || "") + "</p>" +
        (feat.bullets || []).map(function (b) {
          return "<p>· " + b + "</p>";
        }).join("") +
        '<p class="cap-src">口径来源：' + (feat.source || "完整方案") + "</p>";
    } else {
      title.innerHTML = '<span class="cap-pin-no">' + (p.pin || "5") + "</span>" + p.title;
      var calcBlock = (p.calc && p.calc.length)
        ? '<div class="cap-flow"><b>取值 / 计算</b>\n' + p.calc.map(function (l) { return String(l).replace(/</g, "&lt;"); }).join("\n") + "</div>"
        : "";
      var flowBlock = (p.flow && p.flow.length)
        ? '<div class="cap-flow">' + p.flow.map(function (l) { return String(l).replace(/</g, "&lt;"); }).join("\n") + "</div>"
        : "";
      body.innerHTML =
        '<div class="cap-kind">' + (p.kind || "") + "</div>" +
        '<p class="cap-sum">' + (p.summary || "") + "</p>" +
        calcBlock + flowBlock +
        labels.map(function (k, i) {
          return '<div class="cap-detail"><b>' + k + "</b><p>" + ((p.body && p.body[i]) || "—") + "</p></div>";
        }).join("") +
        '<p class="cap-src">口径来源：' + (feat.source || "完整方案") + " · 点「5」查看说明</p>";
    }
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  window.capOccOpenPrd = openPoint;

  function ensureBadge(host, className) {
    if (!host) return null;
    var badge = host.querySelector(".mk.v5, .tag-new, .prd-btn");
    if (badge) return badge;
    badge = document.createElement("span");
    badge.className = className || "mk v5 prd-btn";
    badge.textContent = "5";
    badge.style.marginLeft = "4px";
    host.appendChild(badge);
    return badge;
  }

  function wireEl(el, id) {
    if (!el || el.getAttribute("data-prd-wired") === "1") return;
    el.setAttribute("data-prd-wired", "1");
    el.setAttribute("data-prd", id);
    el.title = (el.title ? el.title + " · " : "") + "点 5 看方案说明";
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      openPoint(id);
    });
  }

  /** 仅本期筛选项挂 5；收款时间/到货时间为现网改名，不标 */
  function wireById(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var box = el.closest ? el.closest(".fi") : null;
    if (box) {
      var lab = box.querySelector("label");
      var badge = ensureBadge(lab, "tag-new prd-btn");
      wireEl(badge, id);
      return;
    }
    wireEl(el, id);
  }

  /** 仅红底本期列挂 5；现网白底列不标 */
  function wireThead() {
    var map = {
      "配送模式": "col-delivery",
      "应结款基准": "col-basis",
      "基准时间 T0": "col-t0",
      "应结款日期 D": "col-d",
      "资金占用费用": "col-fee",
      "计费策略": "col-strategy",
      "确认月": "col-confirm",
      "处理方式": "col-handle",
      "状态": "col-status"
    };
    document.querySelectorAll("#thead th.new").forEach(function (th) {
      var text = (th.textContent || "").replace(/\s+/g, " ").trim();
      var id = null;
      Object.keys(map).forEach(function (k) {
        if (text.indexOf(k) >= 0) id = map[k];
      });
      if (!id) return;
      var badge = ensureBadge(th, "mk v5 prd-btn");
      wireEl(badge, id);
    });
  }

  function wireTabs() {
    var tabMap = {
      pending: "tab-pending",
      dept: "tab-dept",
      done: "tab-done"
    };
    document.querySelectorAll("#tabs button[data-tab]").forEach(function (btn) {
      var id = tabMap[btn.getAttribute("data-tab")];
      if (!id) return;
      var badge = ensureBadge(btn, "mk v5 prd-btn");
      wireEl(badge, id);
    });
  }

  function wireToolbar() {
    ["btnBatch", "btnChangeHandleTop"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var badge = ensureBadge(el, "mk v5 prd-btn");
      wireEl(badge, id === "btnChangeHandleTop" ? "btnChangeHandle" : id);
    });
  }

  function wireTopbar() {
    var tab = document.querySelector(".topbar .tab.on");
    if (!tab) return;
    var badge = ensureBadge(tab, "tag-new prd-btn");
    wireEl(badge, "__feat__"); /* 总述：点开方案总览 */
  }

  function run() {
    injectStyle();
    document.body.setAttribute("data-review", "1");
    /* 本期筛选：不含收款时间/到货时间（现网改名） */
    ["qConfirm", "qBiz", "qHandle"].forEach(wireById);
    wireTabs();
    wireThead();
    wireToolbar();
    wireTopbar();
  }

  window.capOccAttachReview = run;

  function boot() {
    if (window.CAP_OCC_REVIEW_POINTS) run();
    else loadScript("资金占用-review-points.js", run);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
