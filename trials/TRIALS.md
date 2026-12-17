试跑时间 2026-12-17 14:26 上海时间，环境 Node v24，命令都在 trials/ 下可复制重跑。

| 排名 | 仓库 | 试跑内容 | 结果 | 证据 |
|---|---|---|---|---|
| 1 | style-dictionary（npm 5.8.1） | 用本方向 tokens.json（DTCG $type/$value）构建 CSS 变量、ES6 模块、扁平 JSON | **实测通过**：17 个变量，主色 --color-primary: #2ec4f0，间距无奇数 | trials/t1_result.json、trials/out/tokens.css |
| 2 | xstate（npm 5.33.5） | 写奖励领取卡状态机，跑正常 / 超时 / 人工退回三条路径和非法事件 | **实测通过**：三条路径终态正确；可领取态收到 OK 不动，加载中重复 CLAIM 不动（防连点） | trials/t2_result.json |
| 3 | pseudo-localization（npm 3.1.3） | 对 7 条按钮 / 提示文案做伪本地化，算长度膨胀 | **实测通过**，有发现：英文最多膨胀 1.4 倍；**中文源串原样返回**，所以长度测试必须用英文源串 | trials/t3_result.json |

复跑命令：

```bash
cd trials && npm i style-dictionary xstate pseudo-localization
node t1_style_dictionary.mjs && node t2_xstate.mjs && node t3_pseudo.mjs
```

这个发现直接改了校验台：中文按每字 16px 算宽度，不乘膨胀系数；其它语言按英文宽度乘系数（见 lib/rules.js 的 textWidth）。