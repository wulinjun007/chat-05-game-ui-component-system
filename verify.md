更新于 2026-12-17 14:47 上海时间。本节只放验证结果，命令都可复制重跑。

| 项 | 结果 | 命令 / 证据 |
|---|---|---|
| 引擎单测 | 28 / 28 通过 | node tests/*.test.cjs → tests/unit_result.json |
| 交互测试（本地） | 20 / 20 通过 | node tests/ui.cjs http://localhost:PORT/ → tests/ui_result.json |
| 交互测试（线上） | 20 / 20 通过 | node tests/ui.cjs https://wulinjun007.github.io/chat-05-game-ui-component-system/ |
| Top3 试跑 t1（style-dictionary） | 实测通过 | trials/t1_result.json |
| Top3 试跑 t2（xstate） | 实测通过 | trials/t2_result.json |
| Top3 试跑 t3（pseudo-localization） | 实测通过 | trials/t3_result.json |
| 部署 | main fdfee7d · gh-pages fdfee7d（首版；本节更新为第二次提交，哈希见 git log）（Pages 只从 gh-pages 提供，含 .nojekyll） | GitHub 连接器 pushFiles（整批一次提交，未逐文件上传） |

### curl HEAD

```
# curl -sI，2026-12-17 14:47 上海时间
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/.nojekyll
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/index.html
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/app.js
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/styles.css
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/report.md
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/README.md
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/LICENSE
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/iterations/ROUND_LOG.md
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/media/branches.svg
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/media/hero-ai.svg
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/media/sketch-ai.svg
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/media/repos/01.svg
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/samples/verified-repos.json
200 https://wulinjun007.github.io/chat-05-game-ui-component-system/lib/rules.js
```

### 说明

- 插图为二进制 JPEG，连接器只能推送文本，所以把压缩后的图以 data URI 包进 media/hero-ai.svg、media/sketch-ai.svg（仍是同一张 AI 生成图）；原图与截图保留在本地 /workspace/chat-sites/05-game-ui-component-system/，没有上传。
- GitHub 读取（仓库核验）走连接器，无法直接套 shell 的 flock，改为同一单元内串行、每次间隔 ≥1.1 秒；推送期间由后台进程持有 /tmp/sidebiz-github.lock 与 /tmp/sidebiz-push.lock，浏览器测试套 /tmp/sidebiz-browser.lock。
- trials/node_modules 未推送；重跑请先 npm i。
