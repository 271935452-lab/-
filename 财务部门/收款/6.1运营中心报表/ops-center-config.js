window.OPS_CENTER_CONFIG = (function () {
  const styleHtml = [
    '<style id="ops-center-config-style">',
    '.cfg-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:12px;align-items:start}',
    '.cfg-nav{background:#fff;border:1px solid #e5e7eb;padding:8px}',
    '.cfg-nav button{display:block;width:100%;text-align:left;border:0;background:#fff;padding:10px 11px;border-radius:4px;color:#475467;cursor:pointer}',
    '.cfg-nav button:hover{background:#f7fbff}',
    '.cfg-nav button.on{background:#e6f4ff;color:#0958d9;font-weight:700}',
    '.cfg-nav small{display:block;color:#667085;font-size:11px;margin-top:2px;font-weight:400}',
    '.cfg-main{background:#fff;border:1px solid #e5e7eb;min-width:0}',
    '.cfg-section{display:none;padding:14px 16px 16px}',
    '.cfg-section.on{display:block}',
    '.cfg-section h3{margin:0 0 8px;font-size:14px}',
    '.cfg-section .cfg-grid{margin-bottom:0}',
    '@media (max-width:920px){.cfg-layout{grid-template-columns:1fr}.cfg-nav{display:flex;overflow-x:auto}.cfg-nav button{min-width:160px;white-space:nowrap}.cfg-nav small{display:none}}',
    '</style>'
  ].join('');

  const navItems = [
    ['status', '活跃 / 沉默 / 流失', '未下单天数与起算点'],
    ['recover', '可挽回等级', 'A / B / C 应收门槛'],
    ['period', '周期类型', '日频至双月与中断预警']
  ];

  function navHtml() {
    return '<aside class="cfg-nav" aria-label="客户经营配置分组">' + navItems.map((item, index) =>
      '<button type="button" class="' + (index === 0 ? 'on' : '') + '" data-cfg-page="' + item[0] + '">' + item[1] + '<small>' + item[2] + '</small></button>'
    ).join('') + '</aside>';
  }

  const pageHtml = [
    '<section class="report-page" data-report-page="config" hidden>',
    '  <div class="report-page-head">',
    '    <div><h2>客户经营配置</h2><div class="panel-sub">左侧选择配置分组，右侧维护当前组。规则见 PRD。F108</div></div>',
    '    <div class="search-actions">',
    '      <button class="oms-button" type="button" id="cfgReset">恢复底表默认值</button>',
    '      <button class="oms-button primary" type="button" id="cfgSave">保存草稿</button>',
    '    </div>',
    '  </div>',
    '  <div class="report-page-body">',
    '    <div class="report-note">当前报表仍按底表数字展示。本页修改不会重算总览和清单。保存草稿仅为离线演示，不代表已写入 OMS。</div>',
    '    <div class="cfg-layout">',
    navHtml(),
    '      <div class="cfg-main">',
    '        <div class="cfg-section on" id="cfg-status">',
    '          <h3 data-formula-key="statusRule">活跃 / 沉默 / 流失</h3>',
    '          <div class="cfg-grid">',
    '            <label class="search-field"><span>活跃：未下单天数 &lt;</span><input id="cfgActive" type="number" value="90" /></label>',
    '            <label class="search-field"><span>沉默上限：未下单天数 &lt;</span><input id="cfgSilent" type="number" value="180" /></label>',
    '            <label class="search-field"><span>流失：未下单天数 ≥</span><input id="cfgChurn" type="number" value="180" /></label>',
    '            <label class="search-field"><span>流失起算点 <b>F90</b></span><input id="cfgChurnBase" value="按当前月份最后一天" readonly /></label>',
    '          </div>',
    '        </div>',
    '        <div class="cfg-section" id="cfg-recover">',
    '          <h3 data-formula-key="recover">可挽回等级</h3>',
    '          <div class="cfg-grid">',
    '            <label class="search-field"><span>A：2026 应收 ≥（万）</span><input id="cfgA" type="number" value="30" /></label>',
    '            <label class="search-field"><span>B：应收区间（万）</span><input id="cfgB" value="10-30" /></label>',
    '            <label class="search-field"><span>C：应收 &lt;（万）</span><input id="cfgC" type="number" value="10" /></label>',
    '          </div>',
    '        </div>',
    '        <div class="cfg-section" id="cfg-period">',
    '          <h3 data-formula-key="periodRule">周期类型 <b>F108</b></h3>',
    '          <div class="cfg-grid">',
    '            <label class="search-field"><span>入名录：下单月数 ≥</span><input id="cfgPeriodMonths" type="number" value="9" /></label>',
    '            <label class="search-field"><span>日频：间隔天数 ≤</span><input id="cfgDaily" type="number" value="3" /></label>',
    '            <label class="search-field"><span>周频：间隔天数</span><input id="cfgWeekly" value="4-9" /></label>',
    '            <label class="search-field"><span>双周：间隔天数</span><input id="cfgBiweekly" value="10-16" /></label>',
    '            <label class="search-field"><span>月频：间隔天数</span><input id="cfgMonthly" value="25-35" /></label>',
    '            <label class="search-field"><span>双月：间隔天数</span><input id="cfgBimonthly" value="45-70" /></label>',
    '            <label class="search-field"><span>中断预警：超过间隔倍数</span><input id="cfgWarnMul" type="number" step="0.1" value="1.5" /></label>',
    '            <label class="search-field"><span>预警文案</span><input id="cfgWarnText" value="中断预警" readonly /></label>',
    '          </div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '    <div class="export-status" id="cfgStatus" aria-live="polite"></div>',
    '  </div>',
    '</section>'
  ].join('');

  function insertNav(root) {
    const nav = root.querySelector('.nav-group');
    const tabs = root.querySelector('.page-tabs');
    if (nav && !nav.querySelector('[data-report-target="config"]')) {
      const after = nav.querySelector('[data-report-target="definitions"]');
      const btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.type = 'button';
      btn.dataset.reportTarget = 'config';
      btn.innerHTML = '<i class="nav-dot"></i><span>客户经营配置</span>';
      if (after && after.nextSibling) nav.insertBefore(btn, after.nextSibling);
      else nav.appendChild(btn);
    }
    if (tabs && !tabs.querySelector('[data-report-target="config"]')) {
      const after = tabs.querySelector('[data-report-target="definitions"]');
      const btn = document.createElement('button');
      btn.className = 'page-tab';
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      btn.dataset.reportTarget = 'config';
      btn.textContent = '客户经营配置';
      if (after && after.nextSibling) tabs.insertBefore(btn, after.nextSibling);
      else tabs.appendChild(btn);
    }
  }

  function defaults(root) {
    const set = (id, value) => { const el = root.querySelector('#' + id); if (el) el.value = value; };
    set('cfgActive', '90');
    set('cfgSilent', '180');
    set('cfgChurn', '180');
    set('cfgChurnBase', '按当前月份最后一天');
    set('cfgA', '30');
    set('cfgB', '10-30');
    set('cfgC', '10');
    set('cfgPeriodMonths', '9');
    set('cfgDaily', '3');
    set('cfgWeekly', '4-9');
    set('cfgBiweekly', '10-16');
    set('cfgMonthly', '25-35');
    set('cfgBimonthly', '45-70');
    set('cfgWarnMul', '1.5');
    set('cfgWarnText', '中断预警');
  }

  function showSection(root, key) {
    root.querySelectorAll('.cfg-nav button').forEach((btn) => btn.classList.toggle('on', btn.dataset.cfgPage === key));
    root.querySelectorAll('.cfg-section').forEach((section) => section.classList.toggle('on', section.id === 'cfg-' + key));
  }

  function bind(root) {
    const status = root.querySelector('#cfgStatus');
    const say = (text) => { if (status) status.textContent = text; };
    const reset = root.querySelector('#cfgReset');
    const save = root.querySelector('#cfgSave');
    root.querySelectorAll('.cfg-nav button').forEach((btn) => {
      btn.addEventListener('click', () => showSection(root, btn.dataset.cfgPage));
    });
    if (reset) reset.addEventListener('click', () => {
      defaults(root);
      say('已恢复底表默认展示值。');
    });
    if (save) save.addEventListener('click', () => {
      say('离线演示：配置草稿已保存在本页，未写入 OMS。当前报表数字未重算。');
    });
  }

  function mount(root) {
    if (!root) return;
    if (!document.getElementById('ops-center-config-style')) {
      document.head.insertAdjacentHTML('beforeend', styleHtml);
    }
    insertNav(root);
    if (!root.querySelector('[data-report-page="config"]')) {
      const host = root.querySelector('.content') || root;
      host.insertAdjacentHTML('beforeend', pageHtml);
    }
    bind(root);
  }

  return { mount: mount };
})();
