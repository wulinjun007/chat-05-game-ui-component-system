/* 游戏交互组件体系 CH-05 · 页面交互与组件实景预览（原创，MIT） */
(function () {
  'use strict';
  const R = window.GUIRules;
  if (!R) return;
  document.documentElement.classList.add('js');

  const $ = (s, root) => (root || document).querySelector(s);
  const $$ = (s, root) => Array.from((root || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ic = (name, cls) => '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';

  const STATES = Object.fromEntries(R.STATES.map(s => [s.id, s]));
  const STATE_STYLE = {
    loading: { icon: 'refresh', color: '#2ec4f0' },
    disabled: { icon: 'lock', color: '#8e8e93' },
    selected: { icon: 'check', color: '#5e8bff' },
    redDot: { icon: 'bell', color: '#ff453a' },
    limited: { icon: 'clock', color: '#f5a623' },
    owned: { icon: 'check', color: '#3ddc97' },
    claimable: { icon: 'gift', color: '#f5a623' },
    error: { icon: 'alert', color: '#ff453a' },
    empty: { icon: 'search', color: '#8e8e93' }
  };
  const CAT_STYLE = {
    '基础交互': { icon: 'grid', color: '#2ec4f0' },
    '状态与反馈': { icon: 'bolt', color: '#f5a623' },
    '游戏专用': { icon: 'sword', color: '#3ddc97' },
    '容器与浮层': { icon: 'layers', color: '#5e8bff' }
  };

  const DEFAULT_LABEL = {
    'btn-primary': '开始战斗', 'btn-secondary': '查看详情', checkbox: '自动分解装备',
    radio: '画质：高', input: '输入兑换码', dropdown: '亚服 · 星港', chip: '新赛季',
    'reward-card': '领取奖励', 'quest-item': '击败山谷守卫', 'list-item': '星陨法杖 · 传说',
    modal: '确认离开队伍？', toast: '奖励已发放至背包', tooltip: '冷却时间 12 秒',
    confirm: '使用十连抽？', 'panel-header': '背包'
  };
  const DEF_LABEL = { zh: '领取奖励', en: 'Claim reward', de: 'Claim reward', ar: 'Claim reward', pseudo: 'Claim reward' };

  const CATALOG_SAMPLE = {
    'btn-primary': { label: '开始战斗', states: ['selected'] },
    'btn-secondary': { label: '查看详情', states: [] },
    'btn-icon': { label: '', states: ['redDot'] },
    toggle: { label: '', states: ['selected'] },
    checkbox: { label: '自动分解装备', states: ['selected'] },
    radio: { label: '画质：高', states: ['selected'] },
    slider: { label: '', states: [] },
    input: { label: '输入兑换码', states: ['selected'] },
    dropdown: { label: '亚服 · 星港', states: [] },
    'progress-bar': { label: '', states: [] },
    'progress-ring': { label: '', states: [] },
    spinner: { label: '', states: ['loading'] },
    badge: { label: '', states: ['redDot'] },
    chip: { label: '新赛季', states: ['limited'] },
    countdown: { label: '', states: [] },
    'resource-bar': { label: '', states: [] },
    'skill-slot': { label: '', states: ['selected'], variant: 0 },
    'item-slot': { label: '', states: ['selected', 'claimable'], variant: 0 },
    currency: { label: '', states: [] },
    avatar: { label: '', states: [] },
    'reward-card': { label: '领取奖励', states: ['claimable', 'limited'] },
    'quest-item': { label: '击败山谷守卫', states: ['claimable'] },
    'list-item': { label: '星陨法杖 · 传说', states: [] },
    'tab-bar': { label: '', states: ['selected', 'redDot'] },
    modal: { label: '确认离开队伍？', states: [] },
    toast: { label: '奖励已发放至背包', states: [] },
    tooltip: { label: '冷却时间 12 秒', states: [] },
    confirm: { label: '使用十连抽？', states: [] },
    'panel-header': { label: '背包', states: ['redDot'] },
    'scroll-list': { label: '', states: [] }
  };

  /* ---------- 组件预览渲染 ---------- */
  function fmtLeft(ms) {
    if (ms == null || ms <= 0) return '已结束';
    let t = Math.floor(ms / 1000);
    const h = String(Math.floor(t / 3600)).padStart(2, '0');
    const m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
    const s = String(t % 60).padStart(2, '0');
    return h + ':' + m + ':' + s;
  }

  function timerHtml(o) {
    const live = o.deadline != null && o.deadline > o.now;
    return '<span class="timer' + (live ? '' : ' is-over') + '">' + ic('clock') + (live ? fmtLeft(o.deadline - o.now) : '已结束') + '</span>';
  }

  function labelHtml(text, c, o) {
    const L = R.LANG[o.lang] || R.LANG.en;
    const base = R.textWidth(text, o.lang === 'zh' ? 'zh' : 'en');
    const extra = L.cjk ? 0 : Math.round(base * (L.f - 1));
    const room = Math.max(24, c.maxW - 32);
    return '<span class="lbl" style="max-width:' + room + 'px">' + esc(text) +
      (extra > 0 ? '<span class="ghost" style="width:' + extra + 'px" title="译文预计多出的长度"></span>' : '') + '</span>';
  }

  function wrap(c, states, o, kind, extra, inner, options) {
    options = options || {};
    const cls = ['gc', 'k-' + kind, 'c-' + c.id];
    if (extra) cls.push(extra);
    states.forEach(s => cls.push('s-' + s));
    const dir = (R.LANG[o.lang] || R.LANG.en).dir === 'rtl' ? 'rtl' : 'ltr';
    const width = options.width != null ? options.width : c.maxW;
    const style = 'width:' + width + 'px;direction:' + dir + ';--mw:' + Math.max(24, c.maxW - 32) + 'px';
    let overlays = '';
    if (options.flags !== false) {
      if (states.includes('claimable')) overlays += '<span class="ui-flag flag-claim">可领取</span>';
      if (states.includes('owned')) overlays += '<span class="ui-flag flag-owned">已拥有</span>';
    }
    if (options.dot !== false && states.includes('redDot')) overlays += '<span class="dot" aria-hidden="true"></span>';
    if (options.timer !== false && states.includes('limited')) overlays += timerHtml(o);
    return '<div class="' + cls.join(' ') + '" style="' + style + '" data-component="' + c.id + '">' + inner + overlays + '</div>';
  }

  function renderComponent(c, states, o) {
    const loading = states.includes('loading');
    const err = states.includes('error');
    const empty = states.includes('empty');
    const selected = states.includes('selected');
    const spin = '<span class="spin" aria-hidden="true"></span>';
    const txt = o.label == null ? '' : String(o.label);
    const L = labelHtml(txt, c, o);
    const v = o.variant || 0;

    switch (c.id) {
      case 'btn-primary':
        return wrap(c, states, o, 'button', 'btn-primary',
          '<span class="btn-content">' + (loading ? spin : ic('gift')) + L + '</span>' +
          (err ? '<span class="retry">' + ic('refresh') + '重试</span>' : ''));
      case 'btn-secondary':
        return wrap(c, states, o, 'button', 'btn-secondary',
          '<span class="btn-content">' + (loading ? spin : ic('eye')) + L + '</span>' +
          (err ? '<span class="retry">' + ic('refresh') + '重试</span>' : ''));
      case 'btn-icon':
        return wrap(c, states, o, 'iconbtn', '', '<span class="btn-content">' + (loading ? spin : ic('plus')) + '</span>', { width: 48, flags: false });
      case 'toggle':
        return wrap(c, states, o, 'toggle', '',
          '<span class="toggle-track"><span class="toggle-knob">' + (loading ? '<span class="spin spin-sm"></span>' : '') + '</span></span>',
          { width: 64, flags: false, dot: false });
      case 'checkbox':
        return wrap(c, states, o, 'choice', '',
          '<span class="choice-row"><span class="check-box">' + (selected ? ic('check') : '') + '</span>' + L + '</span>',
          { flags: false, dot: false });
      case 'radio':
        return wrap(c, states, o, 'choice', '',
          '<span class="choice-row"><span class="radio-dot">' + (selected ? '<i></i>' : '') + '</span>' + L + '</span>',
          { flags: false, dot: false });
      case 'slider':
        return wrap(c, states, o, 'slider', '',
          '<span class="slider-head"><span class="slider-name">音量</span><span class="slider-val mono">62%</span></span>' +
          '<span class="slider-track"><span class="slider-fill" style="width:62%"></span><span class="slider-thumb" style="left:62%"></span></span>',
          { flags: false, dot: false });
      case 'input': {
        const placeholder = empty || !txt;
        const body = placeholder ? '<span class="lbl field-text is-placeholder">输入兑换码</span>' : L;
        const tail = loading ? spin : (err ? '<span class="field-tail is-bad">' + ic('alert') + '</span>' : '');
        return wrap(c, states, o, 'field', '', ic('search', 'field-ico') + body + tail, { flags: false, dot: false });
      }
      case 'dropdown': {
        const placeholder = empty || !txt;
        const body = placeholder ? '<span class="lbl field-text is-placeholder">选择服务器</span>' : L;
        const tail = loading ? spin : '<span class="field-tail">' + ic('chevron-down') + '</span>';
        return wrap(c, states, o, 'field', 'k-dropdown', '<span class="field-main">' + body + '</span>' + tail, { flags: false, dot: false });
      }
      case 'progress-bar':
        return wrap(c, states, o, 'progress', '',
          '<span class="pb-head"><span class="pb-title">赛季通行证</span><span class="pb-val mono">68%</span></span>' +
          '<span class="pb-track"><span class="pb-fill" style="width:68%"></span></span>', { flags: false, dot: false });
      case 'progress-ring': {
        const r = 38, len = 2 * Math.PI * r, off = len * (1 - 0.72);
        return wrap(c, states, o, 'ring', '',
          '<svg class="ring-svg" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="' + r + '" class="ring-bg"/>' +
          '<circle cx="48" cy="48" r="' + r + '" class="ring-fg" stroke-dasharray="' + len.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
          (loading ? '<span class="ring-center">' + spin + '</span>' : '<span class="ring-val mono">72%</span>'),
          { width: 96, flags: false, dot: false });
      }
      case 'spinner':
        return wrap(c, states, o, 'spinnerbox', '', '<span class="spin spin-xl" role="status" aria-label="加载中"></span>', { width: 64, flags: false, dot: false });
      case 'badge':
        return wrap(c, states, o, 'badgebox', '', '<span class="ui-badge">3</span>', { width: 40, flags: false, dot: false });
      case 'chip':
        return wrap(c, states, o, 'chip', '', ic('clock') + L, { flags: false, dot: false });
      case 'countdown': {
        const live = o.deadline != null && o.deadline > o.now;
        return wrap(c, states, o, 'countdown', '',
          (loading ? spin : ic('clock')) + '<span class="ui-countdown mono">' + (live ? fmtLeft(o.deadline - o.now) : '已结束') + '</span>',
          { flags: false, dot: false, timer: false });
      }
      case 'resource-bar':
        return wrap(c, states, o, 'resource', '',
          '<span class="res-ico">' + (loading ? spin : ic('bolt')) + '</span>' +
          '<span class="res-main"><span class="res-head"><span>体力</span><span class="mono">128 / 200</span></span>' +
          '<span class="res-track"><span class="res-fill" style="width:64%"></span></span></span>', { flags: false });
      case 'skill-slot': {
        const V = [
          { icon: 'bolt', hue: '#2ec4f0', key: 'Q', art: 'linear-gradient(145deg,#1f6f92,#12314f)' },
          { icon: 'sword', hue: '#f5a623', key: 'W', art: 'linear-gradient(145deg,#7a4f1e,#33210e)' },
          { icon: 'shield', hue: '#3ddc97', key: 'E', art: 'linear-gradient(145deg,#1d6a55,#102f2a)' },
          { icon: 'heart', hue: '#ff453a', key: 'R', art: 'linear-gradient(145deg,#7a2e37,#33151b)' }
        ][v % 4];
        return wrap(c, states, o, 'slot', 'k-skill',
          '<span class="art" style="--art:' + V.art + ';--hue:' + V.hue + '">' + ic(V.icon) + '</span>' +
          '<span class="slot-key mono">' + V.key + '</span>' +
          (loading ? '<span class="slot-cd">' + spin + '<b>4.2</b></span>' : ''),
          { width: 72, flags: false });
      }
      case 'item-slot': {
        const V = [
          { icon: 'gift', hue: '#f5a623', art: 'linear-gradient(145deg,#8a5a16,#3a2408)' },
          { icon: 'sword', hue: '#5e8bff', art: 'linear-gradient(145deg,#2f4f88,#14233f)' },
          { icon: 'shield', hue: '#3ddc97', art: 'linear-gradient(145deg,#1f6a56,#0f2f29)' },
          { icon: 'heart', hue: '#ff453a', art: 'linear-gradient(145deg,#7a2e3a,#30141a)' }
        ][v % 4];
        if (empty) {
          return wrap(c, states, o, 'slot', 'k-item', '<span class="art art-empty">' + ic('plus') + '</span>', { width: 88 });
        }
        return wrap(c, states, o, 'slot', 'k-item',
          '<span class="art" style="--art:' + V.art + ';--hue:' + V.hue + '">' + ic(V.icon) + '</span>' +
          '<span class="slot-count mono">×' + (v + 2) + '</span>' +
          (loading ? '<span class="slot-cd">' + spin + '</span>' : ''),
          { width: 88 });
      }
      case 'currency':
        return wrap(c, states, o, 'currency', '',
          loading ? spin : '<span class="coin-ico">' + ic('coin') + '</span><span class="coin-num mono">12,480</span><span class="coin-plus">' + ic('plus') + '</span>',
          { flags: false, timer: false });
      case 'avatar': {
        let inner;
        if (empty) inner = '<span class="avatar-empty">' + ic('user') + '</span>';
        else if (loading) inner = '<span class="avatar-empty">' + spin + '</span>';
        else inner = '<span class="avatar-face">岚</span><span class="avatar-lv mono">42</span>';
        return wrap(c, states, o, 'avatar', '', inner, { width: 72, flags: false });
      }
      case 'reward-card': {
        if (empty) {
          return wrap(c, states, o, 'card', 'k-reward', '<span class="empty-state"><span class="empty-ico">' + ic('gift') + '</span><span>暂无奖励</span></span>', { flags: false });
        }
        const body =
          '<span class="rc-top"><span class="rc-art">' + ic('gift') + '</span>' +
          '<span class="rc-meta"><span class="rc-title">每日补给</span><span class="rc-sub">今日剩余 1 次</span></span></span>' +
          '<span class="rc-reward"><span class="coin-pill">' + ic('coin') + ' ×120</span><span class="rc-tag">稀有</span></span>' +
          '<span class="rc-btn">' + (loading ? spin : '') + L + (err ? '<span class="retry">' + ic('refresh') + '重试</span>' : '') + '</span>';
        return wrap(c, states, o, 'card', 'k-reward', body);
      }
      case 'quest-item':
        return wrap(c, states, o, 'quest', '',
          '<span class="quest-ico">' + ic('flag') + '</span>' +
          '<span class="quest-main"><span class="quest-top">' + L + '<span class="quest-reward">' + ic('coin') + ' +120</span></span>' +
          '<span class="quest-progress"><span class="qp-head"><span>进度 3 / 5</span><span class="mono">60%</span></span>' +
          '<span class="qp-track"><span class="qp-fill" style="width:60%"></span></span></span></span>');
      case 'list-item': {
        let body;
        if (empty) body = '<span class="empty-inline">' + ic('bag') + ' 暂无记录</span>';
        else if (loading) body = '<span class="skel skel-avatar"></span><span class="li-main"><span class="skel skel-line" style="width:56%"></span><span class="skel skel-line sm" style="width:34%"></span></span><span class="li-tail">' + spin + '</span>';
        else body = '<span class="li-avatar">' + ic(v === 1 ? 'shield' : 'sword') + '</span>' +
          '<span class="li-main"><span class="li-title">' + L + '</span><span class="li-sub">传说 · 法术强度 +18%</span></span>' +
          '<span class="li-tail">' + ic('chevron-right') + '</span>';
        return wrap(c, states, o, 'list', '', body);
      }
      case 'tab-bar': {
        const tabs = [
          { icon: 'home', label: '大厅' }, { icon: 'user', label: '英雄' }, { icon: 'bag', label: '背包' },
          { icon: 'flag', label: '任务' }, { icon: 'coin', label: '商店' }
        ];
        const active = selected ? 2 : 0;
        const body = tabs.map((t, i) =>
          '<span class="tab-item' + (i === active ? ' is-active' : '') + '">' + ic(t.icon) + '<span>' + t.label + '</span>' +
          (states.includes('redDot') && i === 3 ? '<span class="dot tab-dot" aria-hidden="true"></span>' : '') + '</span>').join('');
        return wrap(c, states, o, 'tabbar', '', body, { flags: false, dot: false });
      }
      case 'modal': {
        const body = '<span class="dialog-head"><span class="dialog-title">' + L + '</span><span class="dialog-x">' + ic('close') + '</span></span>' +
          '<span class="dialog-body">离开队伍后，本次进度会保留 10 分钟。</span>' +
          (err ? '<span class="dialog-error">' + ic('alert') + ' 网络异常，请重试</span>' : '') +
          '<span class="dialog-actions"><span class="d-btn">取消</span><span class="d-btn d-primary">' + (loading ? spin : '') + '离开队伍</span></span>';
        return wrap(c, states, o, 'dialog', '', body, { flags: false, dot: false, timer: false });
      }
      case 'toast':
        return wrap(c, states, o, 'toast', '',
          ic(err ? 'alert' : 'check', 'toast-ico') + '<span class="toast-text">' + L + '</span>',
          { flags: false, dot: false, timer: false });
      case 'tooltip':
        return wrap(c, states, o, 'tooltip', '', L, { flags: false, dot: false, timer: false });
      case 'confirm': {
        const body = '<span class="dialog-head"><span class="dialog-title">' + L + '</span><span class="dialog-x">' + ic('close') + '</span></span>' +
          '<span class="dialog-body">将消耗 10 张招募券，必得 1 名稀有以上英雄。</span>' +
          (err ? '<span class="dialog-error">' + ic('alert') + ' 招募券不足，请先补充</span>' : '') +
          '<span class="dialog-actions"><span class="d-btn">再想想</span><span class="d-btn d-primary">' + (loading ? spin : '') + '确认招募</span></span>';
        return wrap(c, states, o, 'dialog', '', body, { flags: false, dot: false, timer: false });
      }
      case 'panel-header':
        return wrap(c, states, o, 'panelhead', '',
          '<span class="ph-back">' + ic('chevron-left') + '</span><span class="ph-title">' + L + '</span><span class="ph-spacer"></span>' +
          '<span class="ph-coin">' + ic('coin') + '<span class="mono">12,480</span></span>' +
          '<span class="ph-bell">' + ic('bell') + (states.includes('redDot') ? '<span class="dot ph-dot" aria-hidden="true"></span>' : '') + '</span>' +
          '<span class="ph-avatar">岚</span>', { flags: false, dot: false, timer: false });
      case 'scroll-list': {
        let body;
        if (empty) {
          body = '<span class="empty-state tall">' + ic('bag') + '<span>暂无物品</span><span class="empty-sub">击败守卫或完成任务后，战利品会出现在这里</span></span>';
        } else if (err) {
          body = '<span class="empty-state tall is-bad">' + ic('alert') + '<span>加载失败</span><span class="empty-sub">请检查网络后重试</span><span class="d-btn d-primary d-sm">' + ic('refresh') + '重试</span></span>';
        } else {
          const rows = [
            ['sword', '星陨法杖', '传说 · 法术强度 +18%', '×1'],
            ['map', '回城卷轴', '消耗品 · 引导 3 秒', '×12'],
            ['heart', '体力药剂', '消耗品 · 恢复 60 点', '×5']
          ];
          body = rows.map(r =>
            '<span class="sl-row"><span class="sl-ico">' + ic(r[0]) + '</span><span class="sl-main"><span class="sl-title">' + r[1] + '</span><span class="sl-sub">' + r[2] + '</span></span><span class="sl-count mono">' + r[3] + '</span></span>').join('');
          if (loading) body += '<span class="sl-loading">' + spin + '<span>加载中</span></span>';
        }
        return wrap(c, states, o, 'scrolllist', '', body, { flags: false, dot: false, timer: false });
      }
      default:
        return wrap(c, states, o, 'bar', '', L);
    }
  }

  /* ---------- 自适应缩放 ---------- */
  function fitOne(fit) {
    const stage = fit.closest('.catalog-stage, .tile-stage, .stage');
    if (!stage) return 0;
    const el = fit.firstElementChild;
    if (!el) return 0;
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const w = el.offsetWidth || 1;
    let h = el.offsetHeight || 1;
    if (el.querySelector('.timer')) h += 30;
    const inStage = stage.classList.contains('stage');
    const maxK = inStage ? 2.2 : 1.3;
    const scale = Math.max(0.05, Math.min((sw * 0.84) / w, (sh * (inStage ? 0.78 : 0.8)) / h, maxK));
    fit.style.setProperty('--k', scale.toFixed(3));
    return scale;
  }

  let fitQueued = false;
  function fitAll() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(() => {
      fitQueued = false;
      $$('.fit').forEach(fitOne);
    });
  }

  /* ---------- 校验台 ---------- */
  const sel = $('#c-comp');
  const box = $('#c-states');
  const langSel = $('#c-lang');
  const labelInput = $('#c-label');
  const deadlineSel = $('#c-deadline');
  let userEdited = false;

  function syncLabel() {
    if (!sel) return;
    const compId = sel.value;
    if (langSel.value === 'zh') labelInput.value = DEFAULT_LABEL[compId] || '领取奖励';
    else labelInput.value = DEF_LABEL[langSel.value] || 'Claim reward';
  }

  function picked() {
    return $$('input:checked', box).map(i => i.value);
  }

  function currentOpts() {
    const now = Date.now();
    const dv = deadlineSel.value;
    return {
      label: labelInput.value,
      lang: langSel.value,
      now: now,
      deadline: dv === 'none' ? null : dv === 'past' ? now - 1000 : now + (2 * 3600 + 15 * 60 + 9) * 1000
    };
  }

  function stateZh(k) {
    return k === 'default' ? '默认' : (STATES[k] ? STATES[k].zh : k);
  }

  function fitStage() {
    const holder = $('#c-stage .comp-holder .fit');
    return holder ? fitOne(holder) : 0;
  }

  function run() {
    if (!sel) return;
    const c = R.COMPONENTS.find(x => x.id === sel.value) || R.COMPONENTS[0];
    $$('label', box).forEach(l => l.classList.toggle('na', !c.states.includes(l.dataset.s)));
    const st = picked();
    const o = currentOpts();
    const r = R.check(c.id, st, o);
    const ac = R.acceptance(c.id, st, o);

    $('#c-stage').innerHTML = '<div class="comp-holder"><div class="fit">' + renderComponent(c, st, o) + '</div></div>';

    const verdict = $('#c-verdict');
    verdict.className = 'verdict ' + (r.ok ? 'is-ok' : 'is-bad');
    const vTxt = r.ok ? '通过 · 主视觉：' + stateZh(r.primary) : '拦截 · ' + r.issues.filter(i => i.level === 'error').length + ' 处冲突';
    verdict.innerHTML = ic(r.ok ? 'check' : 'alert') + '<span>' + esc(vTxt) + '</span>';

    $('#c-iss').innerHTML = r.issues.length
      ? r.issues.map(i => '<li class="' + i.level + '"><b class="mono">' + i.id + '</b><span>' + esc(i.text) + '</span></li>').join('')
      : '<li class="ok"><b class="mono">OK</b><span>没有冲突。叠加层：' + (r.layers.length ? r.layers.map(stateZh).join(' / ') : '无') + '</span></li>';

    $('#c-ac').innerHTML = ac.map(a => '<li>' + esc(a) + '</li>').join('');
    const acCount = $('#ac-count'); if (acCount) acCount.textContent = ac.length + ' 条';

    const scale = fitStage();
    $('#c-meta').textContent = c.name + ' · ' + c.cat + ' · 最大宽 ' + c.maxW + 'px · 预览 ' + scale.toFixed(1) + '× · 内容：' + c.content.join(', ') +
      (r.overflow ? ' · 文案 ' + r.overflow.width + '/' + r.overflow.room + 'px' : '');

    window.__last = {
      component: c.id, states: st, lang: o.lang, label: o.label,
      result: { ok: r.ok, primary: r.primary, issues: r.issues.map(i => i.id) },
      acceptance: ac
    };
  }

  function flashBtn(btn, text, fallback) {
    const old = btn.dataset.label || btn.textContent;
    btn.dataset.label = old;
    btn.textContent = text;
    window.setTimeout(() => { btn.textContent = btn.dataset.label || fallback || old; }, 1500);
  }

  function openInValidator(componentId, shouldScroll) {
    if (!sel) return;
    if (!R.COMPONENTS.some(c => c.id === componentId)) return;
    sel.value = componentId;
    if (!userEdited) syncLabel();
    $$('input', box).forEach(i => { i.checked = false; });
    run();
    if (shouldScroll) {
      const tool = $('#tool');
      tool.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
      tool.classList.remove('is-flash');
      void tool.offsetWidth;
      tool.classList.add('is-flash');
      window.setTimeout(() => tool.classList.remove('is-flash'), 1500);
    }
  }

  function initValidator() {
    if (!sel || !box) return;
    const cats = {};
    R.COMPONENTS.forEach(c => { (cats[c.cat] = cats[c.cat] || []).push(c); });
    sel.innerHTML = Object.entries(cats).map(([k, list]) =>
      '<optgroup label="' + k + '">' + list.map(c => '<option value="' + c.id + '">' + c.name + '（' + c.id + '）</option>').join('') + '</optgroup>').join('');
    sel.value = 'reward-card';

    box.innerHTML = R.STATES.map(s =>
      '<label data-s="' + s.id + '"><input type="checkbox" value="' + s.id + '"><span class="st-chip" style="--c:' + STATE_STYLE[s.id].color + '">' + ic(STATE_STYLE[s.id].icon) + s.zh + '</span></label>').join('');

    labelInput.value = DEF_LABEL.zh;
    labelInput.addEventListener('input', () => { userEdited = true; run(); });
    langSel.addEventListener('change', () => { if (!userEdited) syncLabel(); run(); });
    sel.addEventListener('change', () => { if (!userEdited) syncLabel(); run(); });
    deadlineSel.addEventListener('change', run);
    box.addEventListener('change', run);
    $('#c-reset').addEventListener('click', () => {
      $$('input', box).forEach(i => { i.checked = false; });
      run();
    });
    $$('[data-preset]').forEach(btn => btn.addEventListener('click', () => {
      const parts = btn.dataset.preset.split(':');
      sel.value = parts[0];
      if (!userEdited) syncLabel();
      const sts = parts[1].split(',');
      $$('input', box).forEach(i => { i.checked = sts.includes(i.value); });
      run();
    }));

    $('#c-copy').addEventListener('click', () => {
      const t = (window.__last && window.__last.acceptance || []).join('\n');
      const done = () => flashBtn($('#c-copy'), '已复制');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(done, () => flashBtn($('#c-copy'), '复制失败，请手选'));
      } else {
        flashBtn($('#c-copy'), '复制失败，请手选');
      }
    });
    $('#c-json').addEventListener('click', () => {
      const data = window.__last || {};
      const b = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = (data.component || 'component') + '.spec.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });

    const sp = $('#c-sp');
    if (sp) {
      const spRun = () => {
        const list = sp.value.split(/[,，\s]+/).filter(Boolean).map(Number);
        $('#c-sp-out').innerHTML = R.checkSpacing(list).map(x =>
          '<span class="' + (x.ok ? '' : 'no') + '">' + (Number.isFinite(x.v) ? x.v : '?') + (x.ok ? ' ✓' : ' ✗') + '</span>').join('');
      };
      sp.addEventListener('input', spRun);
      spRun();
    }

    const tokCopy = $('#tok-copy');
    if (tokCopy) {
      tokCopy.addEventListener('click', () => {
        const code = $('#token-css');
        const t = code ? code.textContent : '';
        const done = () => flashBtn(tokCopy, '已复制');
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => flashBtn(tokCopy, '复制失败'));
        else flashBtn(tokCopy, '复制失败');
      });
    }

    run();
  }

  /* ---------- 首页 Hero 拼板 ---------- */
  function initHeroScenes() {
    const now = Date.now();
    const future = now + (2 * 3600 + 15 * 60 + 9) * 1000;
    const comp = id => R.COMPONENTS.find(c => c.id === id);
    const o = (label, variant) => ({ label: label || '', lang: 'zh', now: now, deadline: future, variant: variant || 0 });
    const stage = inner => '<div class="tile-stage"><span class="fit">' + inner + '</span></div>';
    const row = inner => '<div class="scene-row">' + inner + '</div>';

    $$('[data-scene]').forEach(tile => {
      const scene = tile.dataset.scene;
      let html = '';
      if (scene === 'reward') {
        html = stage(renderComponent(comp('reward-card'), ['claimable', 'limited'], o('领取奖励')));
      } else if (scene === 'skills') {
        const states = [['selected'], ['loading'], ['error'], ['redDot']];
        html = stage(row(states.map((st, i) => renderComponent(comp('skill-slot'), st, o('', i))).join('')));
      } else if (scene === 'items') {
        html = stage(row(
          renderComponent(comp('item-slot'), ['selected', 'claimable'], o('', 0)) +
          renderComponent(comp('item-slot'), ['owned'], o('', 1)) +
          renderComponent(comp('item-slot'), ['empty'], o('', 2))
        ));
      } else if (scene === 'quest') {
        html = stage(renderComponent(comp('quest-item'), ['claimable'], o('击败山谷守卫')));
      } else if (scene === 'actions') {
        html = stage(row(
          renderComponent(comp('btn-primary'), ['selected'], o('开始战斗')) +
          renderComponent(comp('toggle'), ['selected'], o(''))
        ));
      } else if (scene === 'progress') {
        html = stage(row(
          renderComponent(comp('progress-ring'), [], o('')) +
          renderComponent(comp('countdown'), ['limited'], o(''))
        ));
      }
      if (html) tile.insertAdjacentHTML('beforeend', html);
      const open = () => openInValidator(tile.dataset.open || 'reward-card', true);
      tile.addEventListener('click', open);
      tile.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
    requestAnimationFrame(fitAll);
  }

  /* ---------- 组件目录 ---------- */
  function initCatalog() {
    const grid = $('#catalog-grid');
    const filters = $('#catalog-filters');
    if (!grid || !filters) return;
    const counts = {};
    R.COMPONENTS.forEach(c => { counts[c.cat] = (counts[c.cat] || 0) + 1; });
    const cats = ['全部'].concat(Object.keys(CAT_STYLE));
    filters.innerHTML = cats.map((cat, i) =>
      '<button type="button" class="filter-chip' + (i === 0 ? ' is-active' : '') + '" data-filter="' + cat + '" aria-pressed="' + (i === 0) + '">' +
      cat + '<span class="mono">' + (cat === '全部' ? R.COMPONENTS.length : counts[cat] || 0) + '</span></button>').join('');

    const now = Date.now();
    grid.innerHTML = R.COMPONENTS.map((c, idx) => {
      const s = CATALOG_SAMPLE[c.id] || { label: '', states: [] };
      const o = { label: s.label || '', lang: 'zh', now: now, deadline: now + 8109000, variant: s.variant || 0 };
      const html = renderComponent(c, s.states || [], o);
      const dots = c.states.length
        ? c.states.map(id => '<i class="sd" style="--c:' + STATE_STYLE[id].color + '" title="' + STATES[id].zh + '"></i>').join('')
        : '<i class="sd sd-none" title="无状态"></i>';
      const wide = c.maxW >= 480 || c.id === 'reward-card' || c.id === 'tooltip';
      return '<article class="catalog-card' + (wide ? ' span-2' : '') + '" role="button" tabindex="0" data-component="' + c.id + '" data-cat="' + c.cat + '" aria-label="在检查器中打开 ' + esc(c.name) + '">' +
        '<div class="catalog-stage"><span class="catalog-index mono">' + String(idx + 1).padStart(2, '0') + '</span>' +
        '<div class="catalog-fit"><div class="fit">' + html + '</div></div></div>' +
        '<div class="catalog-info"><div class="catalog-title"><span class="c-name">' + esc(c.name) + '</span><code>' + c.id + '</code></div>' +
        '<div class="catalog-meta"><span class="c-cat"><i style="--c:' + CAT_STYLE[c.cat].color + '"></i>' + c.cat + '</span>' +
        '<span class="mono">' + c.states.length + ' 状态</span><span class="state-dots" aria-label="支持 ' + c.states.length + ' 种状态">' + dots + '</span></div></div>' +
        '<span class="catalog-go" aria-hidden="true">' + ic('arrow-up-right') + '</span></article>';
    }).join('');

    filters.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      const f = btn.dataset.filter;
      $$('.filter-chip', filters).forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      $$('.catalog-card', grid).forEach(card => { card.hidden = !(f === '全部' || card.dataset.cat === f); });
      fitAll();
    });

    const activate = card => { if (card) openInValidator(card.dataset.component, true); };
    grid.addEventListener('click', e => activate(e.target.closest('.catalog-card')));
    grid.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.catalog-card');
        if (card) { e.preventDefault(); activate(card); }
      }
    });
    requestAnimationFrame(fitAll);
  }

  /* ---------- 规则地图 ---------- */
  const RULE_META = {
    R1: { pair: ['loading', 'disabled'], fix: '加载中保留「可操作、待返回」语义；要拒绝操作，等加载结束后再切不可用。' },
    R2: { pair: ['owned', 'claimable'], fix: '领取成功后同一帧切到「已拥有」，同时撤下「可领取」与按钮。' },
    R3: { pair: ['error', 'loading'], fix: '出错先停转圈，给出原因与重试；重试走同一请求，避免重复发放。' },
    R4: { pair: ['owned', 'redDot'], fix: '清掉红点。红点只留给「有待处理的新事项」。' },
    R5: { pair: ['empty', 'selected'], fix: '空列表不保留选中态，先展示空态文案与下一步入口。' },
    R6: { pair: ['disabled', 'selected'], fix: '只有「当前页但被锁定」的标签栏允许同时成立，其余组件去掉选中。' },
    R7: { pair: ['claimable', 'disabled'], fix: '条件未满足写「未达成」或进度，不要又挂「可领取」又让玩家点不动。' },
    R8: { pair: ['limited', 'owned'], fix: '倒计时换成「已拥有」标签，避免玩家误以为还能再买或再领。' },
    R9: {
      labels: ['滑块', '已拥有'], icons: ['grid', 'check'],
      text: '组件不支持某状态：例如滑块没有「已拥有」，勾选后必须报错，而不是默默忽略。',
      fix: '换组件或去掉该状态；以每个组件声明的允许状态表为准。'
    },
    R10: {
      labels: ['限时', '截止时间'], icons: ['clock', 'alert'],
      text: '限时状态缺少服务器 deadline，或已过期：不能停在 00:00:00 继续可点。',
      fix: '传入服务器截止时间；归零后 1 秒内转为「已结束 / 不可用」。'
    },
    R11: {
      labels: ['长文案', '宽度上限'], icons: ['info', 'alert'],
      text: '文案宽度超过组件可用宽度：德语约 ×1.35、阿语约 ×1.25、伪本地化实测最高 ×1.4。',
      fix: '按钮不换行，单行省略 + Tooltip 看全文；卡片允许换两行。'
    }
  };

  function stateChip(id) {
    const m = STATE_STYLE[id];
    return '<span class="state-chip" style="--c:' + m.color + '">' + ic(m.icon) + STATES[id].zh + '</span>';
  }

  function initRules() {
    const grid = $('#rules-grid');
    if (!grid) return;
    const engineRules = R.RULES.slice();
    const extra = [
      { id: 'R9', level: 'error' }, { id: 'R10', level: 'error' }, { id: 'R11', level: 'warn' }
    ];
    const all = engineRules.map(r => ({ id: r.id, level: r.level, text: r.text })).concat(extra.map(r => {
      const m = RULE_META[r.id];
      return { id: r.id, level: r.level, text: m.text };
    }));
    grid.innerHTML = all.map(rule => {
      const meta = RULE_META[rule.id] || {};
      const sev = rule.level === 'error' ? '拦截' : '提醒';
      let pair;
      if (meta.pair) pair = meta.pair.map(stateChip).join('<span class="rule-x">' + ic('close') + '</span>');
      else pair = meta.labels.map((label, i) => '<span class="state-chip is-custom" style="--c:' + (rule.level === 'error' ? '#ff453a' : '#f5a623') + '">' + ic(meta.icons[i]) + label + '</span>').join('<span class="rule-x">' + ic('close') + '</span>');
      return '<article class="rule-card is-' + rule.level + '" data-rule="' + rule.id + '">' +
        '<div class="rule-head"><span class="rule-id mono">' + rule.id + '</span><span class="rule-sev">' + ic(rule.level === 'error' ? 'lock' : 'alert') + sev + '</span></div>' +
        '<div class="rule-pair">' + pair + '</div>' +
        '<p class="rule-text">' + esc(rule.text) + '</p>' +
        '<p class="rule-fix"><span>改法</span>' + esc(meta.fix || '') + '</p></article>';
    }).join('');
  }

  /* ---------- 参考系与仓库核验 ---------- */
  const ANCHOR_REPOS = [
    { full: 'shadcn-ui/ui', stars: 130869, tag: '组件源码', take: '组件代码直接归项目，状态与样式一眼能改。', tint: '#3ddc97' },
    { full: 'mui/material-ui', stars: 99500, tag: '组件库', take: '主题 token 与密度系统，默认值都是可配置项。', tint: '#2ec4f0' },
    { full: 'storybookjs/storybook', stars: 91981, tag: '组件目录', take: '组件 × 状态独立展示，先看状态再看页面。', tint: '#ff6b8a' },
    { full: 'saadeghi/daisyui', stars: 43212, tag: 'CSS 组件', take: '语义化类名加主题变量，不把样式藏进运行时。', tint: '#f5a623' },
    { full: 'chakra-ui/chakra-ui', stars: 40806, tag: '组件系统', take: '主题与无障碍默认值集中声明，减少重复决策。', tint: '#2ec4f0' },
    { full: 'motiondivision/motion', stars: 36837, tag: '动效', take: '弹簧参数与可中断过渡，动效为反馈服务。', tint: '#ff6b8a' },
    { full: 'pmndrs/react-spring', stars: 29394, tag: '动效', take: '物理弹簧而不是固定时长，交互能随时接管。', tint: '#f5a623' },
    { full: 'microsoft/fluentui', stars: 20474, tag: '跨端规范', take: 'token 管主题，组件覆盖多端与多密度。', tint: '#5e8bff' },
    { full: 'radix-ui/primitives', stars: 19828, tag: '无样式原语', take: '用 data-state 暴露状态，样式跟着状态走。', tint: '#3ddc97' },
    { full: 'adobe/react-spectrum', stars: 16144, tag: '无障碍', take: '焦点、键盘、读屏是组件的一等公民。', tint: '#5e8bff' },
    { full: 'primer/css', stars: 13065, tag: 'GitHub 设计系统', take: '中性色 chrome 配功能色，界面不与内容抢。', tint: '#8e8e93' },
    { full: 'carbon-design-system/carbon', stars: 9704, tag: '网格与动效', take: '2x 网格与动效规范，先定节奏再写实现。', tint: '#2ec4f0' }
  ];

  function fmtStars(n) {
    if (n >= 1000) return (n / 1000).toFixed(n >= 100000 ? 1 : 1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  function initReferences() {
    const refGrid = $('#anchor-repos');
    if (refGrid) {
      refGrid.innerHTML = ANCHOR_REPOS.map(r => {
        const mono = r.full.split('/')[0].slice(0, 2).toLowerCase();
        return '<a class="ref-repo" href="https://github.com/' + r.full + '" target="_blank" rel="noopener noreferrer" style="--tint:' + r.tint + '">' +
          '<span class="ref-mark">' + mono + '</span>' +
          '<span class="ref-body"><span class="ref-name">' + r.full + '</span><span class="ref-desc">' + r.take + '</span></span>' +
          '<span class="ref-side"><span class="ref-tag">' + r.tag + '</span><span class="ref-stars mono">' + ic('star') + fmtStars(r.stars) + '</span></span>' +
          '</a>';
      }).join('');
    }

    const dataEl = $('#verified-data');
    const repoGrid = $('#verified-repos');
    if (!dataEl || !repoGrid) return;
    let data;
    try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
    const statusClass = s => s.includes('实测') ? 'ok' : (s.includes('演示') ? 'demo' : 'docs');
    repoGrid.innerHTML = data.repos.map(r => {
      const w = {
        fit: Math.round((r.fit / 40) * 100),
        collab: Math.round((r.collab / 30) * 100),
        trace: Math.round((r.trace / 20) * 100),
        maint: Math.round((r.maint / 10) * 100)
      };
      return '<article class="repo-card' + (r.rank <= 3 ? ' is-top' : '') + '">' +
        '<div class="repo-top"><span class="repo-rank mono">#' + r.rank + '</span><span class="repo-status is-' + statusClass(r.status) + '">' + r.status + '</span></div>' +
        '<h3 class="repo-name"><a href="https://github.com/' + r.full + '" target="_blank" rel="noopener noreferrer">' + r.full + '</a></h3>' +
        '<p class="repo-use">' + esc(r.use) + '</p>' +
        '<div class="repo-score-row"><span class="repo-score mono">' + r.score + '<small>/100</small></span>' +
        '<span class="repo-stars mono">' + ic('star') + r.stars.toLocaleString('en-US') + ' · ' + esc(r.lic) + '</span></div>' +
        '<div class="repo-bar" aria-hidden="true">' +
        '<span class="seg seg-fit" style="width:' + r.fit + '%"></span>' +
        '<span class="seg seg-collab" style="width:' + r.collab + '%"></span>' +
        '<span class="seg seg-trace" style="width:' + r.trace + '%"></span>' +
        '<span class="seg seg-maint" style="width:' + r.maint + '%"></span></div>' +
        '<div class="repo-subs mono"><span>适配 ' + r.fit + '/40</span><span>协同 ' + r.collab + '/30</span><span>追踪 ' + r.trace + '/20</span><span>维护 ' + r.maint + '/10</span></div>' +
        '<p class="repo-note">' + esc(r.note) + '</p></article>';
    }).join('');
  }

  /* ---------- 滚动与动效 ---------- */
  function initChrome() {
    const header = $('#site-header');
    const bar = $('#scroll-progress-bar');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        if (header) header.classList.toggle('is-scrolled', y > 10);
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const targets = $$('[data-reveal]');
    if (!targets.length) return;
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });
    targets.forEach(el => io.observe(el));
  }

  function boot() {
    initValidator();
    initHeroScenes();
    initCatalog();
    initRules();
    initReferences();
    initChrome();
    window.addEventListener('resize', fitAll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
    window.addEventListener('load', fitAll);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
