更新于 2026-12-17 23:24 上海时间（改版后复测）。本节只放验证结果，命令都可复制重跑。

| 项 | 结果 | 命令 / 证据 |
|---|---|---|
| 引擎单测 | 29 / 29 通过 | `node tests/rules.test.cjs` → `tests/unit_result.json` |
| 交互测试（本地） | 24 / 24 通过 | `NODE_PATH=$(npm root -g) node tests/ui.cjs http://127.0.0.1:PORT/` → `tests/ui_result.json` |
| 交互测试（线上） | 24 / 24 通过 | `NODE_PATH=$(npm root -g) node tests/ui.cjs https://wulinjun007.github.io/chat-05-game-ui-component-system/` → `tests/ui_result_live.json` |
| Top3 试跑 t1（style-dictionary） | 实测通过 | `trials/t1_result.json` |
| Top3 试跑 t2（xstate） | 实测通过 | `trials/t2_result.json` |
| Top3 试跑 t3（pseudo-localization） | 实测通过 | `trials/t3_result.json` |
| 页面与资源 | 全部 200 | 首页、report.html、styles.css、app.js、lib/rules.js、report.css、report.js、favicon.svg、research/design-references.md、samples/verified-repos.json、verify.md、.nojekyll |
| 响应式 | 六档无横向滚动 | 1440 / 1280 / 1024 / 768 / 390 / 360 px 截图与 `scrollWidth <= innerWidth` 检查 |
| 减少动态效果 | 通过 | `prefers-reduced-motion: reduce` 下内容全部可见、无位移动画、加载环静止 |
| 运行环境 | 无第三方请求 | 首页与报告页均只请求同源脚本、样式与本地资源；无控制台错误 |
| 部署 | main 与 gh-pages 同步 | 改版提交 `aa84791`，验证记录提交 `5ff8d0c`；Pages 状态 `built`，从 `gh-pages` 发布（含 `.nojekyll`） |

### 线上资源

```
# curl -o /dev/null -w '%{http_code}'，2026-12-17 23:24 上海时间
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/index.html
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/styles.css
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/app.js
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/lib/rules.js
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/report.html
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/report.css
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/report.js
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/favicon.svg
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/research/design-references.md
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/samples/verified-repos.json
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/verify.md
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/.nojekyll
```

### 说明

- 测试命令里的 `NODE_PATH=$(npm root -g)` 用于指向全局安装的 Playwright；仓库不包含 `node_modules`。
- 新版首页不加载 `media/` 里的旧版 AI 示意图；旧图保留并标注「AI 生成」，完整报告正文保留首版记录。
- 规则引擎的 R11 只对 16 个带可见文案的组件执行，物品槽等无文案槽位不会再被误报溢出；对应单测已加入 `tests/rules.test.cjs`。
- 首页与报告页没有任何第三方脚本、字体、图片请求；动效只在悬停、进入视口和判定变化时出现，并在 `prefers-reduced-motion` 下退化。
