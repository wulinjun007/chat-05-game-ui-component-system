/* 游戏交互组件 · 状态组合校验引擎（原创，MIT）。浏览器与 Node 通用。 */
(function (root) {
  const STATES = [
    { id: 'loading', zh: '加载' }, { id: 'disabled', zh: '不可用' }, { id: 'selected', zh: '选中' },
    { id: 'redDot', zh: '红点' }, { id: 'limited', zh: '限时' }, { id: 'owned', zh: '已拥有' },
    { id: 'claimable', zh: '可领取' }, { id: 'error', zh: '错误' }, { id: 'empty', zh: '空内容' }
  ];
  // 视觉优先级：同时成立时，谁决定主视觉（数字越小越优先）
  const PRIORITY = ['error', 'loading', 'disabled', 'empty', 'owned', 'claimable', 'limited', 'selected', 'redDot'];
  const I = 'i', C = 'c', S = 's', G = 'g', F = 'f';
  // [id, 名称, 分类, 最大宽(px@1280), 允许状态, 内容字段]
  const RAW = [
    ['btn-primary', '主按钮', I, 240, 'loading disabled selected redDot limited error', 'label icon? cost?'],
    ['btn-secondary', '次按钮', I, 200, 'loading disabled selected error', 'label icon?'],
    ['btn-icon', '图标按钮', I, 48, 'loading disabled selected redDot', 'icon a11yLabel'],
    ['toggle', '切换开关', I, 64, 'loading disabled selected', 'a11yLabel'],
    ['checkbox', '复选框', I, 320, 'disabled selected error', 'label'],
    ['radio', '单选', I, 320, 'disabled selected', 'label group'],
    ['slider', '滑块', I, 360, 'disabled selected', 'min max step value'],
    ['input', '输入框', I, 400, 'loading disabled selected error empty', 'placeholder value maxLen'],
    ['dropdown', '下拉菜单', I, 320, 'loading disabled selected error empty', 'options value'],
    ['progress-bar', '线性进度条', S, 480, 'loading disabled error', 'value max label?'],
    ['progress-ring', '圆形进度', S, 96, 'loading disabled', 'value max'],
    ['spinner', '加载指示器', S, 64, 'loading', 'a11yLabel'],
    ['badge', '红点/徽章', S, 40, 'redDot', 'count? max'],
    ['chip', '标签芯片', S, 160, 'disabled selected limited', 'label'],
    ['countdown', '倒计时器', S, 160, 'loading disabled limited error', 'deadline serverTime'],
    ['resource-bar', '资源条', S, 280, 'loading redDot limited', 'value max regenAt?'],
    ['skill-slot', '技能槽', G, 72, 'loading disabled selected redDot error', 'icon cooldownMs hotkey'],
    ['item-slot', '物品槽', G, 88, 'loading disabled selected redDot limited owned claimable empty', 'icon rarity count'],
    ['currency', '货币显示', G, 180, 'loading redDot error', 'amount currencyId'],
    ['avatar', '头像', G, 72, 'loading selected redDot empty', 'image level frame?'],
    ['reward-card', '奖励领取卡', G, 240, 'loading disabled selected redDot limited owned claimable error', 'title icon amount deadline?'],
    ['quest-item', '任务追踪项', G, 400, 'disabled selected redDot limited owned claimable', 'title progress reward deadline?'],
    ['list-item', '列表项', F, 560, 'loading disabled selected redDot empty', 'title subtitle? trailing?'],
    ['tab-bar', '标签栏', F, 1184, 'disabled selected redDot', 'tabs[]'],
    ['modal', '模态对话框', F, 720, 'loading error', 'title body actions[]'],
    ['toast', 'Toast', F, 480, 'error', 'message durationMs'],
    ['tooltip', 'Tooltip', F, 320, '', 'text anchor'],
    ['confirm', '确认弹窗', F, 560, 'loading error', 'title body confirm cancel'],
    ['panel-header', '面板标题栏', F, 1184, 'redDot', 'title back? actions?'],
    ['scroll-list', '滚动列表', F, 960, 'loading error empty', 'items[] pageSize']
  ];
  const CAT = { i: '基础交互', s: '状态与反馈', g: '游戏专用', f: '容器与浮层' };
  // 只有带可见文案的组件参与 R11 溢出检查（图标槽、头像、滑块等不显示 label）
  const LABELED = new Set(['btn-primary', 'btn-secondary', 'checkbox', 'radio', 'input', 'dropdown', 'progress-bar', 'chip', 'reward-card', 'quest-item', 'list-item', 'modal', 'toast', 'tooltip', 'confirm', 'panel-header']);
  const COMPONENTS = RAW.map(([id, name, cat, maxW, st, content]) => ({ id, name, cat: CAT[cat], maxW, states: st ? st.split(' ') : [], content: content.split(' ') }));
  // 语言膨胀系数（相对英文源串；建议值，de/ar 为常见经验区间的取值，pseudo 来自 t3 实测最大 1.4）
  const LANG = { zh: { f: 1, cjk: true, dir: 'ltr' }, en: { f: 1, dir: 'ltr' }, de: { f: 1.35, dir: 'ltr' }, ar: { f: 1.25, dir: 'rtl' }, pseudo: { f: 1.4, dir: 'ltr' } };

  const RULES = [
    { id: 'R1', level: 'error', text: '加载 与 不可用 互斥：加载中的控件仍算“可操作待返回”，不可用是“操作被拒绝”', test: s => s.loading && s.disabled },
    { id: 'R2', level: 'error', text: '已拥有 与 可领取 互斥：同一物品不能既已到手又能再领', test: s => s.owned && s.claimable },
    { id: 'R3', level: 'error', text: '错误 与 加载 互斥：出错时必须停止转圈并给出重试', test: s => s.error && s.loading },
    { id: 'R4', level: 'warn', text: '已拥有 时不应再挂红点：红点只表示“有待处理的新事”', test: s => s.owned && s.redDot },
    { id: 'R5', level: 'error', text: '空内容 不能与 选中/已拥有/可领取 共存：没有内容就没有可选、可领的对象', test: s => s.empty && (s.selected || s.owned || s.claimable) },
    { id: 'R6', level: 'warn', text: '不可用 + 选中：只允许用于“当前页但被锁定”的标签，其他组件请去掉选中', test: (s, c) => s.disabled && s.selected && c.id !== 'tab-bar' },
    { id: 'R7', level: 'error', text: '可领取 + 不可用 互斥：能领却点不了会被理解为 bug；条件未满足请用“未达成”文案而不是可领取', test: s => s.claimable && s.disabled },
    { id: 'R8', level: 'warn', text: '限时 + 已拥有：倒计时应换成“已拥有”标签，避免误导玩家再买', test: s => s.limited && s.owned }
  ];

  // 中文：按实际字数算（每字 16px）；其它语言：输入视为英文源串，宽度 × 目标语言膨胀系数
  function textWidth(text, lang) {
    const L = LANG[lang] || LANG.en; let w = 0;
    for (const ch of String(text)) { w += /[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 16 : (ch === ' ' ? 4.5 : 8.8); }
    return Math.round(w * (L.cjk ? 1 : L.f));
  }

  function check(componentId, stateList, opts) {
    opts = opts || {};
    const c = COMPONENTS.find(x => x.id === componentId);
    if (!c) return { ok: false, issues: [{ id: 'R0', level: 'error', text: '未知组件：' + componentId }], primary: null };
    const s = {}; (stateList || []).forEach(k => { s[k] = true; });
    const issues = [];
    for (const k of Object.keys(s)) {
      if (!STATES.find(x => x.id === k)) issues.push({ id: 'R0', level: 'error', text: '未知状态：' + k });
      else if (!c.states.includes(k)) issues.push({ id: 'R9', level: 'error', text: c.name + ' 不支持「' + STATES.find(x => x.id === k).zh + '」状态' });
    }
    for (const r of RULES) if (r.test(s, c)) issues.push({ id: r.id, level: r.level, text: r.text });
    if (s.limited) {
      const left = opts.deadline != null ? opts.deadline - (opts.now != null ? opts.now : Date.now()) : null;
      if (left == null) issues.push({ id: 'R10', level: 'error', text: '限时 必须提供 deadline（服务器时间）' });
      else if (left <= 0) issues.push({ id: 'R10', level: 'error', text: '限时已过期：应自动转为不可用/已结束，而不是显示 00:00:00' });
    }
    let overflow = null;
    if (opts.label != null && LABELED.has(c.id)) {
      const w = textWidth(opts.label, opts.lang || 'zh'); const pad = 32; const room = c.maxW - pad;
      overflow = { width: w, room, over: w > room };
      if (w > room) issues.push({ id: 'R11', level: 'warn', text: '文案宽 ' + w + 'px 超出可用 ' + room + 'px：单行省略 + Tooltip 显示全文，或换两行（按钮禁止换行）' });
    }
    const active = PRIORITY.filter(k => s[k]);
    return { ok: !issues.some(i => i.level === 'error'), issues, primary: active[0] || 'default', layers: active, overflow, component: c };
  }

  function acceptance(componentId, stateList, opts) {
    const r = check(componentId, stateList, opts); const c = r.component; if (!c) return [];
    const zh = k => k === 'default' ? '默认' : (STATES.find(x => x.id === k) || { zh: k }).zh;
    const out = [];
    const st = r.layers.length ? r.layers.map(zh).join(' + ') : '默认';
    out.push('AC-' + c.id + '-01 给定 ' + c.name + ' 处于「' + st + '」，当画面为 1280×720 时，主视觉按「' + zh(r.primary) + '」呈现，所有间距为偶数 px');
    if (r.layers.includes('loading')) out.push('AC-' + c.id + '-02 点击后 100ms 内进入加载；加载中重复点击不再触发请求；超过 8s（建议值）转入错误并显示重试');
    if (r.layers.includes('claimable')) out.push('AC-' + c.id + '-03 领取成功后状态变为「已拥有」，红点在同一帧消失，货币/背包数量同步更新');
    if (r.layers.includes('limited')) out.push('AC-' + c.id + '-04 倒计时以服务器时间为准；归零时 1 秒内转为已结束，不显示负数');
    if (r.layers.includes('redDot')) out.push('AC-' + c.id + '-05 处理掉对应事项后红点消失；父级标签红点按子项汇总，不重复计数');
    if (r.layers.includes('error')) out.push('AC-' + c.id + '-06 错误态给出原因与重试；重试走同一请求，不产生重复发放');
    if (r.overflow) out.push('AC-' + c.id + '-07 ' + (opts && opts.lang || 'zh') + ' 文案宽 ' + r.overflow.width + 'px / 可用 ' + r.overflow.room + 'px：' + (r.overflow.over ? '超出时单行省略并可查看全文' : '不截断'));
    r.issues.forEach((i, n) => out.push('AC-' + c.id + '-X' + (n + 1) + ' [' + i.id + '] 组合应被拦截或修正：' + i.text));
    return out;
  }

  function checkSpacing(list) { return list.map(v => ({ v, ok: Number.isInteger(v) && v % 2 === 0 && v > 0 })); }

  const api = { STATES, PRIORITY, COMPONENTS, LANG, RULES, check, acceptance, textWidth, checkSpacing };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GUIRules = api;
})(typeof self !== 'undefined' ? self : this);
