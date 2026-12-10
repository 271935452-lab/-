/* 点页面上的 4，打开这一条说明。页顶：返回 4.0 导航、历史 PRD、4.0 交互清单、4.0 功能说明。 */
(function () {
  var points = window.COMMISSION_V40_POINTS || [];
  var file = decodeURIComponent((location.pathname || "").split("/").pop() || "");
  var byId = {};
  points.forEach(function (p) { byId[p.id] = p; });
  var mine = [];
  var seen = {};
  points.forEach(function (p) {
    if ((p.pages || []).indexOf(file) < 0 || seen[p.id]) return;
    seen[p.id] = true;
    mine.push(p);
  });

  var FEATURE = {
    "人员映射表-MVP.html": "维护谁在哪段时间按什么身份计提。一条记录是一名员工、一段生效区间、一个提成角色。同月可以有多条。",
    "新增人员映射-MVP.html": "新建一条人员映射。工号来自员工管理，提成角色在这里定，规则包可以空着自动匹配。",
    "编辑人员映射-MVP.html": "修改一条已有映射。工号和昵称只读，生效区间、提成角色、规则包可以改。",
    "批量导入人员映射-MVP.html": "用模板一次写入多条人员映射。先预检，失败行留在结果里改完再导入。",
    "引用规则包-独立弹窗页-MVP.html": "给人员映射指定或更换规则包。空着则按组织自动匹配。",
    "提成试算表-直客与同行-MVP.html": "按人、按月算出提成。财务在这里筛选、试算、发布给业务、确认发放。业务只看已发布的行。",
    "表外导入成本列表-MVP.html": "月度调整台账。表外成本、绩效系数按人和月入账，再进试算。未发放的行可以改。",
    "导入表外成本弹窗页-MVP.html": "把表外成本按模板导入月度调整。先预检，重复和匹配不上的行进失败明细。",
    "导入绩效系数弹窗页-MVP.html": "按员工和月份导入绩效系数。108% 记成 1.08。同一员工同一月不能重复。",
    "编辑规则-MVP.html": "维护一条规则的命中条件和计算方式。规则挂在某个规则包下，保存后按版本试算。",
    "规则包-规则子母表-MVP.html": "规则包列表。一个包对应一套组织加提成角色，里面挂多条规则。",
    "规则列表-MVP.html": "把包里的规则平铺出来，按名称、规则包、角色、状态查。点进去编辑单条规则。",
    "规则包详情-MVP.html": "只读看一个规则包的主档、包内规则和版本差异。",
    "规则包编辑-弹窗页-MVP.html": "新建或修改规则包。分公司和提成角色必填，包内编排在这里选相加或互斥。",
    "销售产品列表-MVP.html": "销售产品主数据。提成按产品命中时，用这里的产品。",
    "月度提成归档与运单明细-MVP.html": "按归档批次看运单底表。财务用它核对件数、计费重和退件，再供试算取数。",
    "基数方案列表-MVP.html": "基数方案的主档列表。点版本看每个版本被多少条规则引用。",
    "基数维护-公式构建器.html": "编辑一条基数方案的公式。规则只引用这里的编码，不在规则页重写公式。",
    "数据字典-内陆费服务商与费用类型-MVP.html": "维护哪些服务商要扣内陆费，以及费用大类是扣毛利还是扣提成。",
    "每月毛利调整明细表-MVP.html": "按客户单号看毛利调整的上期和本期。试算里的毛利调整金额从这里来。",
    "更新记录-MVP.html": "提成原型的改动记录。",
    "流程图-业务与提成场景-MVP.html": "业务场景和提成计算怎么串起来的示意。"
  };

  var st = document.createElement("style");
  st.textContent =
    ".mark4{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;" +
    "margin-left:4px;padding:0 4px;border-radius:50%;background:#fff7e6;color:#d46b08;" +
    "border:1px solid #ffd591;font-size:10px;font-weight:700;line-height:1;vertical-align:middle;cursor:pointer;}" +
    ".fab-prd-toggle{display:none!important;}" +
    "html,body,.app-main,.page,.bd-main,.sticky-bar{padding-right:0!important;}" +
    ".sticky-bar{right:0!important;}" +
    "body.trial-prd-page{padding-right:0!important;}" +
    ".v40-docbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;}" +
    ".v40-docbar button,.v40-docbar a{border:1px solid #d0d7e2;background:#fff;border-radius:6px;padding:6px 12px;" +
    "font-size:13px;line-height:1.4;cursor:pointer;color:#334155;text-decoration:none;}" +
    ".v40-docbar button:hover,.v40-docbar a:hover{border-color:#91caff;color:#1677ff;}" +
    ".v40-docbar a.is-back{margin-right:auto;}" +
    ".v40-docbar .is-pin{color:#d46b08;background:#fff7e6;border-color:#ffd591;}" +
    ".v40-docbar .is-pin:hover{color:#d46b08;border-color:#d46b08;}" +
    "#v40PointDialog,#v40DocDialog{border:0;border-radius:10px;padding:0;width:min(560px,92vw);" +
    "max-height:min(84vh,760px);box-shadow:0 16px 60px rgba(0,0,0,.18);z-index:10050;}" +
    "#v40DocDialog.is-wide{width:min(860px,94vw);}" +
    "#v40PointDialog::backdrop,#v40DocDialog::backdrop{background:rgba(15,23,42,.35);}" +
    ".v40-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;" +
    "padding:14px 16px 10px;border-bottom:1px solid #e2e8f0;}" +
    ".v40-hd h2{margin:0;font-size:16px;line-height:1.4;}" +
    ".v40-bd{padding:12px 16px 16px;overflow:auto;max-height:calc(84vh - 64px);font-size:13px;line-height:1.65;}" +
    ".v40-no{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;" +
    "margin-right:6px;border-radius:50%;background:#fff7e6;color:#d46b08;border:1px solid #ffd591;" +
    "font-size:11px;font-weight:700;vertical-align:1px;}" +
    ".v40-kind{display:inline-block;font-size:11px;color:#d46b08;background:#fff7e6;" +
    "border:1px solid #ffd591;border-radius:4px;padding:1px 6px;margin:0 0 8px;}" +
    ".v40-sum{margin:0 0 8px;color:#475569;}" +
    ".v40-detail{display:grid;grid-template-columns:52px 1fr;gap:4px 8px;margin:4px 0;}" +
    ".v40-detail b{color:#64748b;}" +
    ".v40-detail p{margin:0;}" +
    ".v40-card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;margin:0 0 10px;}" +
    ".v40-card h3{margin:0 0 6px;font-size:15px;}" +
    ".v40-miss{border-color:#ffd591;background:#fff7e6;}" +
    "#v40DocDialog .prd-side,#v40DocDialog .prd-side-trial,#v40DocDialog .prd-rail{" +
    "display:block!important;position:static!important;width:auto!important;height:auto!important;" +
    "max-height:none!important;inset:auto!important;border:0!important;background:transparent!important;" +
    "padding:0!important;overflow:visible!important;box-shadow:none!important;}";
  document.head.appendChild(st);

  var scriptSrc = (document.currentScript && document.currentScript.src) || "";
  var labels = ["为啥做", "页面上", "系统里"];

  function hrefFor(id) {
    var base = scriptSrc.replace(/commission-v40-bridge\.js.*$/, "");
    return base + "提成4.0-PRD-交互稿.html#" + id;
  }

  function pointHtml(p) {
    return "<div class=\"v40-kind\">" + p.kind + " · 本期</div>" +
      "<p class=\"v40-sum\">" + p.summary + "</p>" +
      labels.map(function (k, i) {
        return "<div class=\"v40-detail\"><b>" + k + "</b><p>" + (p.body[i] || "—") + "</p></div>";
      }).join("") +
      "<p style=\"margin:10px 0 0\"><a href=\"" + hrefFor(p.id) + "\">在交互 PRD 中打开</a></p>";
  }

  var pointDlg = document.createElement("dialog");
  pointDlg.id = "v40PointDialog";
  pointDlg.innerHTML =
    "<div class=\"v40-hd\"><h2 id=\"v40PointTitle\"></h2>" +
    "<button type=\"button\" id=\"v40PointClose\">关闭</button></div>" +
    "<div class=\"v40-bd\" id=\"v40PointBody\"></div>";
  document.body.appendChild(pointDlg);
  pointDlg.querySelector("#v40PointClose").addEventListener("click", function () { pointDlg.close(); });

  function openPoint(id) {
    var p = byId[id];
    if (!p) return;
    document.getElementById("v40PointTitle").innerHTML =
      "<span class=\"v40-no\">4</span>" + p.title;
    document.getElementById("v40PointBody").innerHTML = pointHtml(p);
    if (typeof pointDlg.showModal === "function") pointDlg.showModal();
  }

  document.addEventListener("click", function (e) {
    var pin = e.target.closest && e.target.closest(".mark4");
    if (!pin) return;
    var id = pin.getAttribute("data-v40");
    if (!id || !byId[id]) return;
    e.preventDefault();
    e.stopPropagation();
    openPoint(id);
  }, true);

  var docDlg = document.createElement("dialog");
  docDlg.id = "v40DocDialog";
  docDlg.innerHTML =
    "<div class=\"v40-hd\"><h2 id=\"v40DocTitle\"></h2>" +
    "<button type=\"button\" id=\"v40DocClose\">关闭</button></div>" +
    "<div class=\"v40-bd\" id=\"v40DocBody\"></div>";
  document.body.appendChild(docDlg);
  docDlg.querySelector("#v40DocClose").addEventListener("click", function () { docDlg.close(); });

  function openDoc(title, nodeOrHtml, wide) {
    docDlg.classList.toggle("is-wide", !!wide);
    document.getElementById("v40DocTitle").textContent = title;
    var body = document.getElementById("v40DocBody");
    body.innerHTML = "";
    if (typeof nodeOrHtml === "string") body.innerHTML = nodeOrHtml;
    else body.appendChild(nodeOrHtml);
    if (typeof docDlg.showModal === "function") docDlg.showModal();
  }

  var histBox = document.createElement("div");
  var rails = [].slice.call(document.querySelectorAll(".prd-side, .prd-side-trial, .prd-rail"));
  rails.forEach(function (rail) { histBox.appendChild(rail); });
  if (!rails.length) {
    histBox.innerHTML = "<p style=\"margin:0;color:#64748b\">本页没有往期说明。</p>";
  }
  document.querySelectorAll(".content").forEach(function (el) {
    if (getComputedStyle(el).display !== "grid") return;
    el.style.gridTemplateColumns = "320px minmax(0, 1fr)";
  });

  var marked = {};
  document.querySelectorAll(".mark4[data-v40]").forEach(function (el) {
    if (el.closest(".app-sidenav, .sidenav-nav, nav")) return;
    marked[el.getAttribute("data-v40")] = true;
  });

  function checklistHtml() {
    var html = mine.map(function (p) {
      return "<article class=\"v40-card\" id=\"list-" + p.id + "\">" +
        "<h3><span class=\"v40-no\">4</span>" + p.title + "</h3>" +
        pointHtml(p) + "</article>";
    }).join("");
    var missing = [];
    Object.keys(marked).forEach(function (id) {
      if (!seen[id]) missing.push(id);
    });
    if (missing.length) {
      html += "<article class=\"v40-card v40-miss\"><h3>页面上有 4，清单未收录</h3><p>" +
        missing.join("、") + "</p></article>";
    }
    if (!html) html = "<p style=\"margin:0;color:#64748b\">本页没有本期标 4 的调整。</p>";
    return html;
  }

  function featureHtml() {
    var text = FEATURE[file] || "本页是提成管理原型。";
    return "<p style=\"margin:0 0 8px\">" + text + "</p>" +
      "<p style=\"margin:0;color:#64748b\">本期标 4 的条目在「4.0 交互清单」。往期口径在「历史 PRD」。点页面上的 4，打开对应那一条。</p>";
  }

  var host = document.querySelector("main .page") ||
    document.querySelector(".bd-main") ||
    document.querySelector("main") ||
    document.querySelector(".app-main");
  var bar = document.createElement("div");
  bar.className = "v40-docbar";
  var navHref = "../财务部门/4.0-模块导航.html";
  if (/\/提成管理\/二期\//.test(decodeURIComponent(location.pathname))) navHref = "../../财务部门/4.0-模块导航.html";
  bar.innerHTML =
    "<a class=\"is-back\" href=\"" + navHref + "\">返回 4.0 导航</a>" +
    "<button type=\"button\" class=\"is-hist\" id=\"v40BtnHist\">历史 PRD</button>" +
    "<button type=\"button\" class=\"is-pin\" id=\"v40BtnList\">4.0 交互清单</button>" +
    "<button type=\"button\" class=\"is-pin\" id=\"v40BtnFeat\">4.0 功能说明</button>";
  if (host) {
    var content = host.querySelector(":scope > .content");
    if (content) host.insertBefore(bar, content);
    else host.insertBefore(bar, host.firstChild);
  } else {
    document.body.insertBefore(bar, document.body.firstChild);
  }
  document.getElementById("v40BtnHist").addEventListener("click", function () {
    openDoc("历史 PRD", histBox, true);
  });
  document.getElementById("v40BtnList").addEventListener("click", function () {
    openDoc("4.0 交互清单", checklistHtml(), true);
  });
  document.getElementById("v40BtnFeat").addEventListener("click", function () {
    openDoc("4.0 功能说明", featureHtml(), false);
  });

  var menu4 = {
    "人员映射表-MVP.html": "map-code",
    "新增人员映射-MVP.html": "map-status",
    "编辑人员映射-MVP.html": "map-status",
    "表外导入成本列表-MVP.html": "off-crud",
    "导入表外成本弹窗页-MVP.html": "off-code",
    "规则包-规则子母表-MVP.html": "pkg-fields",
    "规则列表-MVP.html": "pkg-list",
    "编辑规则-MVP.html": "rule-addon",
    "提成试算表-直客与同行-MVP.html": "trial-publish",
    "月度提成归档与运单明细-MVP.html": "wb-return"
  };
  document.querySelectorAll(".sidenav-nav a.sidenav-link").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href.indexOf("#") >= 0) return;
    var name = href.split("/").pop().split("?")[0];
    var id = menu4[name];
    if (!id || a.querySelector(".mark4, span[title='4']")) return;
    var pin = document.createElement("span");
    pin.className = "mark4";
    pin.setAttribute("data-v40", id);
    pin.title = "4";
    pin.textContent = "4";
    a.appendChild(pin);
  });

  if (location.hash === "#dev-trial-log-matrix" || location.hash.indexOf("#v40-") === 0) {
    if (location.hash === "#dev-trial-log-matrix") openDoc("历史 PRD", histBox, true);
    else openPoint(location.hash.slice(5));
  }
})();
