// node tests/ui.cjs <url> — 校验台、组件目录、参考系与移动端交互测试
// 依赖 Playwright（本地可用 NODE_PATH=$(npm root -g) 指向全局安装）
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const url = process.argv[2];
  if (!url) { console.error('用法: node tests/ui.cjs <url>'); process.exit(2); }
  const out = [];
  const t = (n, c) => out.push((c ? 'PASS ' : 'FAIL ') + n);
  const launchOpts = { headless: true };
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) launchOpts.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;

  const b = await chromium.launch(launchOpts);
  const p = await b.newPage({ viewport: { width: 1360, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const reqs = [];
  p.on('request', r => reqs.push(r.url()));
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForSelector('#c-comp option', { state: 'attached' });

  // 校验台（沿用首版 20 条交互断言）
  t('30 个组件选项', await p.$$eval('#c-comp option', o => o.length) === 30);
  t('9 个状态复选框', await p.$$eval('#c-states input', o => o.length) === 9);
  t('初始判定为通过', (await p.textContent('#c-verdict')).startsWith('通过'));

  await p.click('button[data-preset="reward-card:owned,claimable"]');
  t('已拥有+可领取 → 拦截', (await p.textContent('#c-verdict')).startsWith('拦截'));
  t('列出 R2', (await p.textContent('#c-iss')).includes('R2'));

  await p.click('button[data-preset="btn-primary:loading,disabled"]');
  t('加载+不可用 → R1', (await p.textContent('#c-iss')).includes('R1'));

  await p.click('button[data-preset="item-slot:claimable,limited,selected,redDot"]');
  t('四层叠加 通过，主视觉=可领取', (await p.textContent('#c-verdict')).includes('可领取'));
  t('预览渲染倒计时', await p.$('#c-stage .timer') !== null);

  await p.selectOption('#c-deadline', 'past');
  t('过期 → R10', (await p.textContent('#c-iss')).includes('R10'));

  await p.selectOption('#c-comp', 'btn-primary');
  await p.click('#c-reset');
  await p.selectOption('#c-lang', 'de');
  await p.fill('#c-label', 'Claim reward and equip now');
  t('德语长串 → R11 警告', (await p.textContent('#c-iss')).includes('R11'));
  t('虚线框显示多出长度', await p.$('#c-stage .ghost') !== null);

  await p.selectOption('#c-lang', 'ar');
  t('阿拉伯语预览为 RTL', await p.$eval('#c-stage .gc', e => getComputedStyle(e).direction) === 'rtl');

  await p.selectOption('#c-comp', 'slider');
  await p.check('#c-states input[value=owned]');
  t('滑块+已拥有 → R9', (await p.textContent('#c-iss')).includes('R9'));
  t('不支持的状态有划线样式', await p.$eval('#c-states label[data-s=owned]', e => e.classList.contains('na')));

  t('验收用例非空', await p.$$eval('#c-ac li', l => l.length) >= 2);

  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#c-json')]);
  t('导出 JSON 文件名', dl.suggestedFilename() === 'slider.spec.json');

  await p.fill('#c-sp', '8, 15');
  t('间距 15 标红', (await p.textContent('#c-sp-out')).includes('15 ✗'));

  // 改版新增：真实预览目录、规则地图与参考系
  t('组件目录 30 张实景卡', await p.$$eval('.catalog-card', els => els.length) === 30);
  await p.click('[data-filter="游戏专用"]');
  t('分类筛选：游戏专用 6 张', await p.$$eval('.catalog-card:not([hidden])', els => els.length) === 6 && await p.$$eval('.catalog-card:not([hidden])', els => els.every(e => e.dataset.cat === '游戏专用')));
  t('规则地图 11 张', await p.$$eval('.rule-card', els => els.length) === 11);
  t('参考系 12 个锚点仓库 + 13 个实测仓库', await p.$$eval('.ref-repo', els => els.length) === 12 && await p.$$eval('.repo-card', els => els.length) === 13);

  t('无控制台错误', errs.length === 0);
  t('无第三方请求', reqs.every(u => u.startsWith(new URL(url).origin)));

  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(url, { waitUntil: 'networkidle' });
  await m.waitForSelector('.catalog-card');
  t('手机端无横向滚动', await m.evaluate(() => document.documentElement.scrollWidth <= 392));

  await b.close();
  const pass = out.filter(x => x.startsWith('PASS')).length;
  console.log(out.join('\n'));
  console.log('RESULT ' + pass + '/' + out.length);
  if (errs.length) console.log('ERRORS', errs);
  const outFile = path.join(__dirname, 'ui_result' + (url.includes('github.io') ? '_live' : '') + '.json');
  fs.writeFileSync(outFile, JSON.stringify({ url, time: new Date().toISOString(), pass, total: out.length, out, errs }, null, 2));
  process.exit(pass === out.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
