# 对话 05｜游戏交互组件体系 CH-05

30 个游戏高频组件、9 种状态、11 条组合规则；在线「状态组合校验台」自动拦截冲突并生成验收用例。

2026-12-17 晚改版：首页换成近黑底 Bento 与 30 个组件的实景预览，新增规则地图、GitHub 设计参考系、13 个工程仓库可视化核验与独立报告阅读页。旧版蓝晒图纸风格与 AI 示意图不再占据首屏，原始报告正文保留。

- 在线首页：https://wulinjun007.github.io/chat-05-game-ui-component-system/
- 完整报告（独立阅读页）：https://wulinjun007.github.io/chat-05-game-ui-component-system/report.html
- 设计参考系（GitHub 四话题前 50 快照 + 12 个锚点仓库）：[research/design-references.md](research/design-references.md)
- 验证记录：[verify.md](verify.md)
- 去 AI 味与改版记录：[iterations/ROUND_LOG.md](iterations/ROUND_LOG.md)

## 页面结构

- `index.html`：首页；组件目录、规则卡、参考系与仓库卡由 `app.js` 读取 `lib/rules.js` 和内嵌 JSON 渲染
- `styles.css`：深色视觉系统、响应式布局、30 个组件的实景预览样式
- `app.js`：校验台、组件目录筛选、Hero 拼板、规则地图、参考系、滚动进度与减少动态效果处理
- `lib/rules.js`：状态组合校验引擎（浏览器与 Node 通用，规则与代码原创，MIT）
- `report.html` / `report.css` / `report.js`：完整报告阅读页（保留原文，自动生成目录与阅读进度）
- `tests/`：规则单测（29 条）与 UI 测试（24 条）
- `trials/`：Style Dictionary、XState、伪本地化三项实测脚本与结果
- `research/`：GitHub 设计系统话题前 50 的检索快照与归纳
- `media/`：旧版 AI 示意图与仓库卡，保留并标注「AI 生成」；新版首页不加载它们

## 本地运行与测试

```bash
# 任意静态服务器即可（不用构建）
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080/

# 规则引擎单测
node tests/rules.test.cjs

# UI 测试（需要 Playwright；本机可指向全局安装）
NODE_PATH=$(npm root -g) node tests/ui.cjs http://127.0.0.1:8080/
```

线上测试把 URL 换成 `https://wulinjun007.github.io/chat-05-game-ui-component-system/`。

## 说明

- 规则与代码原创，MIT 许可；不含任何公司内部组件或未授权素材。
- 价格、阈值为建议值，判断标「推断」；仓库评分为按本项目需要打的推断分，不是官方评级。
- 首页没有第三方脚本、字体、图片请求；所有组件预览由本地渲染器生成。动效只在悬停、进入视口和判定变化时出现，并在 `prefers-reduced-motion` 下退化为静止或淡入。
- GitHub Pages 实际从 `gh-pages` 分支发布；`main` 与 `gh-pages` 同步更新。
