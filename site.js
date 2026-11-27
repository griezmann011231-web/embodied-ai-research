'use strict';

(() => {
  const data = window.research;
  const get = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const evidenceLink = (id, label = id, style = '') =>
    '<button type="button" class="evidence-link ' + style + '" data-evidence="' + esc(id) + '" aria-label="' +
    esc(label + '，' + data.evidence[id].title) + '">' + esc(label) + '</button>';
  const refs = (ids) => ids.map((id) => evidenceLink(id)).join('');
  const fields = (entries) => '<dl class="info-grid">' + entries.map(([label, value]) =>
    '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>'
  ).join('') + '</dl>';
  const status = (label, style = '') => '<span class="status ' + style + '">' + esc(label) + '</span>';
  const evidenceStatus = (entry) => status(entry.verificationStatus, entry.verificationStatus === data.checked ? 'verified' : '');
  const options = (values) => values.map((value) => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
  const select = (id, label, choices) => '<label for="' + id + '">' + esc(label) + '<select id="' + id +
    '"><option value="">全部</option>' + options(choices) + '</select></label>';
  const unique = (items) => [...new Set(items)];

  get('judgments').innerHTML = data.judgments.map((item) =>
    '<article class="judgment"><span class="judgment-label">' + esc(item.label) + '</span><h3>' + esc(item.title) +
    '</h3><p>' + esc(item.body) + '</p><span class="judgment-status">' + esc(item.status) +
    '</span><div class="refs">' + refs(item.refs) + '</div></article>'
  ).join('');
  [
    ['definition-refs',['E13','E14']], ['market-method-refs',['E15','E16']], ['scene-method-refs',['E19']],
    ['entry-method-refs',['E20','E29']], ['model-refs',['E21']]
  ].forEach(([id, ids]) => { get(id).innerHTML = refs(ids); });

  get('market-filters').innerHTML = select('market-scope','统计对象',unique(data.marketRows.map((row) => row.scope))) +
    select('market-geography','地区',unique(data.marketRows.map((row) => row.geography))) +
    select('market-kind','实际／预测',['实际','预测']);
  function renderMarket() {
    const scope = get('market-scope').value;
    const geography = get('market-geography').value;
    const kind = get('market-kind').value;
    const rows = data.marketRows.filter((row) =>
      (!scope || row.scope === scope) && (!geography || row.geography === geography) && (!kind || row.kind === kind)
    );
    get('market-count').textContent = '共 ' + rows.length + ' 条记录';
    get('market-rows').innerHTML = rows.map((row) => '<tr><th scope="row">' + esc(row.sourceName) +
      '</th><td>' + esc(row.scope) + '</td><td>' + esc(row.geography) + '</td><td>' + esc(row.period) +
      '</td><td>' + esc(row.value) + '</td><td>' + esc(row.unit) + '</td><td>' + esc(row.sourceDate) +
      '</td><td>' + esc(row.kind) + '</td><td>' + evidenceStatus(row) + ' ' + evidenceLink(row.id) + '</td></tr>'
    ).join('') || '<tr><td colspan="9">没有符合筛选条件的记录。</td></tr>';
  }
  get('market-filters').addEventListener('change', renderMarket);
  renderMarket();

  get('scene-options').innerHTML = data.scenarios.map((scene, index) =>
    '<button type="button" class="button" data-scene="' + index + '" aria-controls="scene-detail" aria-pressed="false">' +
    esc(scene.name) + '</button>'
  ).join('');
  function renderScene(index) {
    const scene = data.scenarios[index];
    get('scene-options').querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.scene) === index);
    });
    get('scene-detail').innerHTML = status(scene.tag, 'neutral') + '<h3>' + esc(scene.line) + '</h3>' + fields([
      ['客户痛点',scene.pain], ['购买决策人',scene.buyer], ['替代方案',scene.alternatives],
      ['验收指标',scene.metrics], ['落地障碍',scene.barrier], ['待验证问题',scene.question]
    ]) + '<div class="refs">' + refs(scene.refs) + '</div>';
  }
  get('scene-options').addEventListener('click', (event) => {
    const button = event.target.closest('[data-scene]');
    if (button) renderScene(Number(button.dataset.scene));
  });
  renderScene(0);

  get('layer-map').innerHTML = data.layers.map((layer) =>
    '<button type="button" class="layer-button" data-layer="' + layer.id + '" aria-controls="layer-detail" aria-pressed="false"><span>' +
    esc(layer.name) + '</span><strong>' + esc(layer.title) + '</strong><small>' + esc(layer.summary) + '</small></button>'
  ).join('');
  function renderLayer(id) {
    const layer = data.layers.find((item) => item.id === id);
    get('layer-map').querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.layer === id);
    });
    get('layer-detail').innerHTML = fields([
      ['主要产品',layer.product], ['客户类型',layer.client], ['能力门槛',layer.barrier], ['商业验证',layer.test]
    ]) + '<div class="refs">' + refs(layer.refs) + '</div>';
  }
  const layerName = (id) => data.layers.find((layer) => layer.id === id).name;
  get('layer-map').addEventListener('click', (event) => {
    const button = event.target.closest('[data-layer]');
    if (button) renderLayer(button.dataset.layer);
  });
  renderLayer('up');

  get('company-filters').innerHTML = '<label for="company-search">企业名称<input id="company-search" type="search" placeholder="搜索中英文名称"></label>' +
    select('company-layer','产业链环节',data.layers.map((layer) => layer.name));
  const selection = new Set();
  function renderCompanies() {
    const query = get('company-search').value.trim().toLowerCase();
    const location = get('company-layer').value;
    const visible = data.companies.filter((company) => (!location || layerName(company.layer) === location) &&
      (company.name + ' ' + company.alias).toLowerCase().includes(query));
    get('company-count').textContent = '显示 ' + visible.length + ' 家企业';
    get('company-items').innerHTML = visible.map((company) =>
      '<div class="company-item"><label><input type="checkbox" data-company="' + esc(company.name) + '"' +
      (selection.has(company.name) ? ' checked' : '') + '><span><strong>' + esc(company.name) + '</strong><small>' +
      esc(layerName(company.layer)) + '</small></span></label>' + evidenceLink(company.ref) + '</div>'
    ).join('') || '<p>没有符合筛选条件的企业。</p>';
  }
  const comparisonFields = [
    ['product','产品形态'], ['client','目标客户'], ['income','收入模式'], ['delivery','部署／交付证据'],
    ['production','下线'], ['order','订单／协议'], ['revenue','已确认或披露的收入'],
    ['capability','能力特点'], ['gap','缺失信息']
  ];
  function renderComparison(message) {
    const companies = [...selection].map((name) => data.companies.find((company) => company.name === name));
    get('comparison-state').textContent = message || '已选择 ' + companies.length + '／3 家' +
      (companies.length ? ' · ' + [...selection].join('、') : '');
    get('clear-comparison').disabled = !companies.length;
    get('compare-panel').hidden = !companies.length;
    get('company-comparison').innerHTML = companies.length ? '<thead><tr><th scope="col">比较项目</th>' +
      companies.map((company) => '<th scope="col">' + esc(company.name) + '</th>').join('') +
      '</tr></thead><tbody>' + comparisonFields.map(([key, label]) => '<tr><th scope="row">' + esc(label) + '</th>' +
      companies.map((company) => {
        const value = company[key] || data.unknown;
        const sources = company.name === '优必选' && ['product','client','capability'].includes(key) ? ['E31'] : [company.ref];
        return '<td>' + esc(value) +
          (value === data.unknown || key === 'gap' ? '' : sources.map((id) => evidenceLink(id,id,'cell-ref')).join('')) + '</td>';
      }).join('') + '</tr>').join('') + '</tbody>' : '';
  }
  get('company-search').addEventListener('input', renderCompanies);
  get('company-layer').addEventListener('change', renderCompanies);
  get('company-items').addEventListener('change', (event) => {
    const input = event.target.closest('[data-company]');
    if (!input) return;
    if (input.checked && selection.size === 3) {
      input.checked = false;
      renderComparison('最多对比三家。请先取消选择一家。当前为 ' + [...selection].join('、') + '。');
      return;
    }
    if (input.checked) selection.add(input.dataset.company);
    else selection.delete(input.dataset.company);
    renderComparison();
  });
  get('clear-comparison').addEventListener('click', () => {
    selection.clear();
    renderCompanies();
    renderComparison();
    get('company-search').focus();
  });
  renderCompanies();
  renderComparison();

  get('path-grid').innerHTML = data.paths.map((path) =>
    '<article class="panel path-card">' + status(path.priority, 'verified') + '<h3>' + esc(path.title) + '</h3>' +
    fields([['目标客户与需求',path.client], ['可售产品与服务',path.offer], ['能力与缺口',path.gap],
      ['验证周期',path.cycle], ['资本与人才投入',path.investment], ['首批客户获取',path.acquisition],
      ['暂停投入条件',path.stop]]) + '<div class="refs">' + refs(path.refs) + '</div></article>'
  ).join('');

  const numberFormat = new Intl.NumberFormat('zh-CN', {maximumFractionDigits: 3});
  const number = (value) => numberFormat.format(value);
  const roundStable = (value) => Math.round(value * 100000000) / 100000000;
  let model = {};
  let preset = '';
  get('scenario-presets').innerHTML = Object.keys(data.modelPresets).map((key) =>
    '<button type="button" class="button" data-preset="' + esc(key) + '" aria-pressed="false">' + esc(key) + '</button>'
  ).join('');
  get('model-fields').innerHTML = data.modelFields.map((item) => {
    const value = 'model-' + item.key;
    return '<div class="model-field"><label for="' + value + '">' + esc(item.name) + '</label>' +
      '<input class="numeric-input" type="number" data-model="' + item.key + '" id="' + value + '" min="0" max="' +
      item.max + '" step="' + item.step + '" aria-describedby="' + value + '-unit"><small id="' + value + '-unit">' +
      esc(item.unit) + '</small><input class="range-input" type="range" data-model="' + item.key + '" min="0" max="' +
      item.max + '" step="' + item.step + '" aria-label="' + esc(item.name + '滑块（' + item.unit + '）') + '"></div>';
  }).join('');
  const modelInputs = [...get('model-fields').querySelectorAll('input')];
  function updatePresetButtons() {
    get('scenario-presets').querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', button.dataset.preset === preset));
  }
  function renderModel() {
    const {device, setup, jobs, labor, rate, maintenance, energy, other} = model;
    const initial = roundStable(device + setup);
    const gross = roundStable(jobs * labor * (rate / 100));
    const operating = roundStable(maintenance + energy + other);
    const savings = roundStable(gross - operating);
    const payback = savings > 0 ? initial / savings : null;
    const formulas = [
      ['初始投入 I', number(device) + ' + ' + number(setup) + ' = ' + number(initial) + ' 万元'],
      ['年度毛节省 G', number(jobs) + ' × ' + number(labor) + ' × ' + number(rate) + '% = ' + number(gross) + ' 万元/年'],
      ['年度运营成本 O', number(maintenance) + ' + ' + number(energy) + ' + ' + number(other) + ' = ' + number(operating) + ' 万元/年'],
      ['年度净节省 S', number(gross) + ' − ' + number(operating) + ' = ' + number(savings) + ' 万元/年'],
      ['回本期 P', savings > 0 ? 'I ÷ S = ' + number(initial) + ' ÷ ' + number(savings) + ' ≈ ' + number(payback) + ' 年'
        : '年度净节省 ≤ 0，简单回本公式不适用']
    ];
    get('model-result').innerHTML = '<span>简单回本期</span><strong class="model-kpi numeric">' +
      (payback === null ? '当前假设下无法实现简单回本' : number(payback) + ' <small>年</small>') +
      '</strong><dl>' + formulas.map(([label, value]) => '<div><dt>' + esc(label) +
      '</dt><dd class="numeric">' + esc(value) + '</dd></div>').join('') + '</dl>';
  }
  function setModel(name) {
    model = {...data.modelPresets[name]};
    preset = name;
    modelInputs.forEach((input) => { input.value = model[input.dataset.model]; });
    updatePresetButtons();
    renderModel();
  }
  function syncModel(input, commit = false) {
    const key = input.dataset.model;
    const old = model[key];
    if (input.value === '' || !Number.isFinite(input.valueAsNumber)) {
      if (commit) input.value = old;
      return;
    }
    const bounded = Math.max(0, Math.min(Number(input.max), input.valueAsNumber));
    const step = Number(input.step);
    model[key] = roundStable(Math.round(bounded / step) * step);
    modelInputs.filter((peer) => peer.dataset.model === key && (peer !== input || commit))
      .forEach((peer) => { peer.value = model[key]; });
    if (model[key] !== old) preset = '';
    updatePresetButtons();
    renderModel();
  }
  get('scenario-presets').addEventListener('click', (event) => {
    const button = event.target.closest('[data-preset]');
    if (button) setModel(button.dataset.preset);
  });
  get('model-fields').addEventListener('input', (event) => syncModel(event.target));
  get('model-fields').addEventListener('change', (event) => syncModel(event.target, true));
  get('reset-model').addEventListener('click', () => setModel('基准'));
  setModel('基准');

  const entries = Object.values(data.evidence);
  get('evidence-filters').innerHTML = select('verify-filter','核验状态',['已核验','待核验']) +
    select('claim-filter','证据类型',['事实','推断','假设','预测']) +
    select('chapter-filter','章节',unique(entries.map((entry) => entry.chapter)));
  function renderEvidence() {
    const verification = get('verify-filter').value;
    const claim = get('claim-filter').value;
    const chapter = get('chapter-filter').value;
    const filtered = entries.filter((entry) => (!verification ||
      (verification === '已核验') === (entry.verificationStatus === data.checked)) &&
      (!claim || entry.claimType === claim) && (!chapter || entry.chapter === chapter));
    get('evidence-count').textContent = '显示 ' + filtered.length + '／' + entries.length + ' 条记录';
    get('evidence-list').innerHTML = filtered.map((entry) => '<div class="evidence-row">' +
      evidenceLink(entry.id,entry.id + ' ' + entry.title) + '<span class="evidence-source">' + esc(entry.chapter) +
      '</span><span class="evidence-type">' + esc(entry.claimType) + '</span>' + evidenceStatus(entry) + '</div>'
    ).join('') || '<p>没有符合筛选条件的证据。</p>';
  }
  get('evidence-filters').addEventListener('change', renderEvidence);
  renderEvidence();
  get('validation-list').innerHTML = data.gaps.map((gap) => '<article class="gap-row">' +
    status(gap.level, gap.level === '高影响' ? '' : 'neutral') + '<div><h3>' + esc(gap.title) + '</h3><p>' +
    esc(gap.detail) + '</p><div class="refs">' + refs(gap.refs) + '</div></div></article>'
  ).join('');

  const dialog = get('evidence-dialog');
  let lastEvidenceButton;
  function openEvidence(button) {
    const entry = data.evidence[button.dataset.evidence];
    lastEvidenceButton = button;
    const properties = [
      ['来源',entry.sourceName], ['发布日期',entry.sourceDate], ['数据期间',entry.period],
      ['报告页码',entry.pptPage], ['性质',entry.claimType], ['核验日期',entry.verifiedAt || '待核验或属分析假设']
    ];
    if (entry.geography) properties.push(['地区',entry.geography], ['口径',entry.scope], ['单位',entry.unit], ['数值',entry.value]);
    get('drawer-content').innerHTML = '<div class="refs">' + status(entry.id,'neutral') + evidenceStatus(entry) +
      '</div><h2 id="drawer-title">' + esc(entry.title) + '</h2>' + fields(properties) +
      '<h3>来源摘要</h3><p>' + esc(entry.summary) + '</p><h3>使用限制</h3><p>' + esc(entry.note) + '</p>' +
      (entry.sourceUrl ? '<a class="drawer-source" href="' + esc(entry.sourceUrl) +
      '" target="_blank" rel="noopener noreferrer">打开来源原文（新窗口）</a>' : '');
    dialog.showModal();
    get('close-evidence').focus();
  }
  get('close-evidence').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (lastEvidenceButton?.isConnected) lastEvidenceButton.focus({preventScroll: true});
  });

  const mainSections = [...document.querySelectorAll('main > section')];
  const nav = get('section-nav');
  const links = [...nav.querySelectorAll('a')];
  const menu = get('menu-button');
  function markSection(id) {
    links.forEach((link) => {
      if (link.hash === '#' + id) {
        link.setAttribute('aria-current','location');
        get('active-section').textContent = link.textContent.trim().slice(1).trim();
      } else link.removeAttribute('aria-current');
    });
  }
  let demoIndex = -1;
  let demoOrigin;
  const steps = [
    {title:'研究问题',sections:['overview']},
    {title:'市场口径',sections:['market']},
    {title:'客户与场景',sections:['scenes']},
    {title:'产业链与企业',sections:['companies']},
    {title:'市场进入路径',sections:['entry']},
    {title:'测算与验证行动',sections:['calculator','evidence']}
  ];
  function focusSection(id) {
    const heading = get(id).querySelector('h1, h2');
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
  }
  function setDemo(index, focus = true) {
    demoIndex = index;
    const step = steps[index];
    mainSections.forEach((section) => { section.hidden = !step.sections.includes(section.id); });
    get('demo-position').textContent = (index + 1) + '／' + steps.length;
    get('demo-title').textContent = step.title;
    get('demo-progress').value = index + 1;
    get('demo-prev').disabled = index === 0;
    get('demo-next').textContent = index === steps.length - 1 ? '结束演示' : '下一步';
    window.scrollTo({top: 0, behavior: 'instant'});
    if (focus) focusSection(step.sections[0]);
  }
  function startDemo(origin) {
    demoOrigin = {button: origin, scroll: window.scrollY};
    setMenu(false);
    document.body.classList.add('demo-mode');
    get('demo-bar').hidden = false;
    setDemo(0);
  }
  function exitDemo() {
    demoIndex = -1;
    mainSections.forEach((section) => { section.hidden = false; });
    document.body.classList.remove('demo-mode');
    get('demo-bar').hidden = true;
    window.scrollTo({top: demoOrigin.scroll, behavior:'instant'});
    demoOrigin.button.focus({preventScroll:true});
  }
  function nextStep() {
    if (demoIndex >= steps.length - 1) exitDemo();
    else setDemo(demoIndex + 1);
  }
  get('demo-prev').addEventListener('click', () => {
    if (demoIndex > 0) setDemo(demoIndex - 1);
  });
  get('demo-next').addEventListener('click', nextStep);
  get('demo-exit').addEventListener('click', exitDemo);
  document.addEventListener('keydown', (event) => {
    if (dialog.open) return;
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
      return;
    }
    if (demoIndex < 0 || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input, select, textarea, [contenteditable], .table-scroll')) return;
    if (event.key === 'ArrowRight' && demoIndex < steps.length - 1) {
      event.preventDefault();
      setDemo(demoIndex + 1);
    }
    if (event.key === 'ArrowLeft' && demoIndex > 0) {
      event.preventDefault();
      setDemo(demoIndex - 1);
    }
  });

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', open);
    if (open) (nav.querySelector('[aria-current]') || links[0]).focus();
  }
  menu.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  document.addEventListener('click', (event) => {
    const evidenceButton = event.target.closest('[data-evidence]');
    if (evidenceButton) {
      openEvidence(evidenceButton);
      return;
    }
    const start = event.target.closest('[data-start]');
    if (start) {
      startDemo(start);
      return;
    }
    const samePage = event.target.closest('a[href^="#"]');
    if (samePage && samePage.hash !== '#main' && get(samePage.hash.slice(1))) {
      const id = samePage.hash.slice(1);
      if (demoIndex >= 0) {
        event.preventDefault();
        const next = steps.findIndex((step) => step.sections.includes(id));
        setDemo(next, false);
        get(id).scrollIntoView({behavior:'instant'});
        focusSection(id);
      } else {
        setMenu(false);
        markSection(id);
        focusSection(id);
      }
    } else if (!event.target.closest('#sidebar, #menu-button')) setMenu(false);
  });

  let scrollPending = false;
  function updateSection() {
    scrollPending = false;
    if (demoIndex >= 0) return;
    const contentBoundary = Math.min(265, window.innerHeight * .32);
    const visible = mainSections.filter((section) => section.getBoundingClientRect().top <= contentBoundary);
    markSection((visible.at(-1) || mainSections[0]).id);
  }
  window.addEventListener('scroll', () => {
    if (!scrollPending) {
      scrollPending = true;
      requestAnimationFrame(updateSection);
    }
  }, {passive:true});
  updateSection();
})();
