# 设计参考系：GitHub 设计系统榜单与全球动效规范
检索时间：2026-12-17（上海时间）。数据来源：GitHub Search API（`sort=stars&order=desc`），由已登录的 `gh` CLI 查询。
## 方法
- 拉取 4 个 GitHub 话题的星标前 50：`design-system`、`component-library`、`ui-components`、`design-tokens`，合计 200 条。- 榜单里混有系统设计面试、教程合集、agent skill、工具站等与界面规范无关的条目；人工剔除后，只把与设计规范、组件库、token、动效直接相关的条目用于归纳。星标数与排名会随时间变化，这里记录的是检索时快照，不是永久排名。- 另查 12 个锚点仓库的当前星标与描述（页面「12 个锚点仓库」同源），并对照 Apple HIG Motion、Material 3 Motion、WCAG 2.3.3、Radix Animation、Polaris/Carbon/Primer 的公开文档。- 结论不是「照抄前 50」，而是提炼 6 条可落地原则：中性 chrome 把颜色留给状态；Token 先行；状态是一等公民；可访问性是默认值；动效只做确认/解释/指路；说人话、留证据。
## 12 个锚点仓库（2026-12-17 查询）
| 仓库 | 星标 | 定位 | 借了什么 |
|---|---:|---|---|
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 130,869 | 组件源码 | 组件代码直接归项目，状态与样式一眼能改 |
| [mui/material-ui](https://github.com/mui/material-ui) | 99,500 | 组件库 | 主题 token 与密度系统，默认值可配置 |
| [storybookjs/storybook](https://github.com/storybookjs/storybook) | 91,981 | 组件目录 | 组件 × 状态独立展示 |
| [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,212 | CSS 组件 | 语义化类名加主题变量 |
| [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,806 | 组件系统 | 主题与无障碍默认值集中声明 |
| [motiondivision/motion](https://github.com/motiondivision/motion) | 36,837 | 动效 | 弹簧参数与可中断过渡 |
| [pmndrs/react-spring](https://github.com/pmndrs/react-spring) | 29,394 | 动效 | 物理弹簧而不是固定时长 |
| [microsoft/fluentui](https://github.com/microsoft/fluentui) | 20,474 | 跨端规范 | token 管主题，覆盖多端与多密度 |
| [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19,828 | 无样式原语 | 用 data-state 暴露状态 |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | 16,144 | 无障碍 | 焦点、键盘、读屏是一等公民 |
| [primer/css](https://github.com/primer/css) | 13,065 | GitHub 设计系统 | 中性色 chrome 配功能色 |
| [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) | 9,704 | 网格与动效 | 2x 网格与动效规范 |

## 全球规范与视觉参考
- [appleslides.com](https://appleslides.com)：近黑底、圆角 Bento、缩略图优先的浏览节奏；只借版式节奏，不使用苹果素材或商标。- [Apple HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)：动效用于传达状态、反馈与空间关系；尊重 Reduce Motion。- [Material 3 · Motion](https://m3.material.io/styles/motion/overview/how-it-works)：过渡服务于层级与连续性，时长与缓动按距离和强调级别选择。- [WCAG 2.2 SC 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)：交互触发的非必要动效应可关闭。- [Radix Primitives · Animation](https://www.radix-ui.com/primitives/docs/guides/animation)：挂载/卸载动画与 data-state 配合。
## 话题 `design-system` 星标前 50（原始快照）
| # | 仓库 | 星标 | 许可证 | 描述 |
|---:|---|---:|---|---|
| 1 | [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 380,672 | NOASSERTION | Learn how to design large-scale systems. Prep for the system design interview. |
| 2 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 141,856 | MIT | A collection of DESIGN.md files analysis by popular brand design systems. Drop o |
| 3 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 130,236 | MIT | Agent skills that give coding agents taste: art direction, reference images and |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99,500 | MIT | Material UI: Comprehensive React component library that implements Google's Mate |
| 5 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,212 | MIT | 🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library |
| 6 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,806 | MIT | Chakra UI is a component system for building SaaS products with speed ⚡️ |
| 7 | [onlook-dev/onlook](https://github.com/onlook-dev/onlook) | 28,369 | Apache-2.0 | The Developer Tool for Designers • An Open-Source AI-First Design tool • Visuall |
| 8 | [pedronauck/docz](https://github.com/pedronauck/docz) | 23,550 | MIT | ✍ It has never been so easy to document your things! |
| 9 | [gztchan/awesome-design](https://github.com/gztchan/awesome-design) | 17,909 | none | 🌟 Curated design resources from all over the world. |
| 10 | [stenciljs/core](https://github.com/stenciljs/core) | 13,168 | NOASSERTION | A toolchain for building scalable, enterprise-ready component systems on top of |
| 11 | [primer/css](https://github.com/primer/css) | 13,065 | MIT | Primer is GitHub's design system. This is the CSS implementation |
| 12 | [markmead/hyperui](https://github.com/markmead/hyperui) | 12,293 | MIT | Free Tailwind CSS v4 components for your next project, designed to enhance your |
| 13 | [jdan/98.css](https://github.com/jdan/98.css) | 11,669 | MIT | A design system for building faithful recreations of old UIs |
| 14 | [mui/base-ui](https://github.com/mui/base-ui) | 11,666 | MIT | Unstyled UI components for building accessible web apps and design systems. From |
| 15 | [material-components/material-web](https://github.com/material-components/material-web) | 11,551 | Apache-2.0 | Material Design Web Components |
| 16 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,849 | NOASSERTION | 🚀A modern, comprehensive, flexible design system and React UI library, AI-friend |
| 17 | [akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten) | 10,668 | MIT | React Native UI library built on the Eva Design System: 30+ themeable, accessibl |
| 18 | [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) | 9,704 | Apache-2.0 | A design system built by IBM |
| 19 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9,419 | MIT | Open-source UI component library and front-end development framework based on Ta |
| 20 | [nuejs/nue](https://github.com/nuejs/nue) | 8,796 | MIT | Fastest way to build modern websites |
| 21 | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | 8,655 | MIT | Cross-platform UI/UX design reviewer based on Apple HIG. Works with Flutter, Tau |
| 22 | [grommet/grommet](https://github.com/grommet/grommet) | 8,350 | Apache-2.0 | a react-based framework that provides accessibility, modularity, responsiveness, |
| 23 | [rebassjs/rebass](https://github.com/rebassjs/rebass) | 7,898 | MIT | :atom_symbol: React primitive UI components built with styled-system. |
| 24 | [react95-io/React95](https://github.com/react95-io/React95) | 7,309 | MIT | 🌈🕹  Windows 95 style UI component library for React |
| 25 | [unovue/reka-ui](https://github.com/unovue/reka-ui) | 7,011 | MIT | An open-source UI component library for building high-quality, accessible design |
| 26 | [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | 6,503 | MIT | An agent skill for building premium, immersive, scroll-driven websites. Works wi |
| 27 | [elastic/eui](https://github.com/elastic/eui) | 6,391 | NOASSERTION | Elastic UI Framework 🙌 |
| 28 | [vmware-archive/clarity](https://github.com/vmware-archive/clarity) | 6,382 | MIT | Clarity is a scalable, accessible, customizable, open source design system built |
| 29 | [chakra-ui/panda](https://github.com/chakra-ui/panda) | 6,276 | MIT | 🐼 Universal, Type-Safe, CSS-in-JS Framework for Design Systems ⚡️ |
| 30 | [Appllama/appllama-skills](https://github.com/Appllama/appllama-skills) | 6,223 | MIT | A builder, not just a researcher. Agent skills that turn top-grossing app patter |
| 31 | [Shopify/polaris-react-archive](https://github.com/Shopify/polaris-react-archive) | 6,143 | NOASSERTION | Shopify's Polaris Design System - React implementation (Deprecated) |
| 32 | [skeletonlabs/skeleton](https://github.com/skeletonlabs/skeleton) | 6,101 | MIT | Skeleton is an adaptive design system powered by Tailwind CSS. |
| 33 | [basscss/basscss](https://github.com/basscss/basscss) | 5,897 | MIT | Low-level CSS Toolkit – the original Functional/Utility/Atomic CSS library |
| 34 | [arco-design/arco-design](https://github.com/arco-design/arco-design) | 5,787 | MIT | A comprehensive React UI components library based on Arco Design |
| 35 | [chakra-ui/ark](https://github.com/chakra-ui/ark) | 5,517 | MIT | Unstyled, accessible UI components for your design System. Works in React, Vue, |
| 36 | [system-ui/theme-ui](https://github.com/system-ui/theme-ui) | 5,410 | MIT | Build consistent, themeable React apps based on constraint-based design principl |
| 37 | [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui) | 5,389 | none | React & React Native Components & Patterns (copy-paste components & patterns cra |
| 38 | [Manavarya09/design-extract](https://github.com/Manavarya09/design-extract) | 5,346 | MIT | Extract any website's complete design system with one command. DTCG tokens, sema |
| 39 | [VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | 4,877 | MIT | Awesome Claude Design: 68 ready-to-use design system inspirations in DESIGN.md f |
| 40 | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 4,691 | MIT | UI design skill for Claude Code, Codex and other AI agents: explore distinct dir |
| 41 | [alibaba-fusion/next](https://github.com/alibaba-fusion/next) | 4,680 | MIT | 🦍 A configurable component library for web built on React. |
| 42 | [geist-org/geist-ui](https://github.com/geist-org/geist-ui) | 4,540 | MIT | A design system for building modern websites and applications. |
| 43 | [pinterest/gestalt](https://github.com/pinterest/gestalt) | 4,389 | Apache-2.0 | A set of React UI components that supports Pinterest’s design language |
| 44 | [dembrandt/dembrandt](https://github.com/dembrandt/dembrandt) | 4,314 | MIT | Extract any website’s design system into tokens in seconds: logo, colors, typogr |
| 45 | [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) | 4,097 | MIT | List of 67 awesome DESIGN.md and SKILL.md design skill files for agentic tools l |
| 46 | [primer/react](https://github.com/primer/react) | 3,958 | MIT | An implementation of GitHub's Primer Design System using React |
| 47 | [sakofchit/system.css](https://github.com/sakofchit/system.css) | 3,957 | MIT | A design system for building retro Apple interfaces |
| 48 | [youneslaaroussi/ui-buttons](https://github.com/youneslaaroussi/ui-buttons) | 3,882 | MIT | 100 Modern CSS Buttons. Every style that you can imagine. |
| 49 | [shadcn-ui/lint](https://github.com/shadcn-ui/lint) | 3,872 | MIT | An agent-first linter for Tailwind design systems. Write design system rules tha |
| 50 | [React95/React95](https://github.com/React95/React95) | 3,849 | NOASSERTION | A React components library with Win95 UI |

## 话题 `component-library` 星标前 50（原始快照）
| # | 仓库 | 星标 | 许可证 | 描述 |
|---:|---|---:|---|---|
| 1 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 54,433 | NOASSERTION | The largest open-source library of animated, interactive, and customizable React |
| 2 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,212 | MIT | 🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library |
| 3 | [heroui-inc/heroui](https://github.com/heroui-inc/heroui) | 31,449 | Apache-2.0 | 🚀 Beautiful, fast and modern React UI library. (Previously NextUI) |
| 4 | [layui/layui](https://github.com/layui/layui) | 30,601 | MIT | 一套遵循浏览器原生态开发模式的 Web UI 组件库。 |
| 5 | [element-plus/element-plus](https://github.com/element-plus/element-plus) | 27,903 | MIT | 🎉 A Vue.js 3 UI Library made by Element team |
| 6 | [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19,828 | MIT | Radix Primitives is an open-source UI component library for building high-qualit |
| 7 | [tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui) | 18,644 | MIT | A Vue 3 Component Library. Fairly Complete. Theme Customizable. Uses TypeScript. |
| 8 | [bootstrap-vue/bootstrap-vue](https://github.com/bootstrap-vue/bootstrap-vue) | 14,395 | MIT | MOVED to https://github.com/bootstrap-vue-next/bootstrap-vue-next |
| 9 | [Semantic-Org/Semantic-UI-React](https://github.com/Semantic-Org/Semantic-UI-React) | 13,184 | MIT | The official Semantic-UI-React integration |
| 10 | [segmentio/evergreen](https://github.com/segmentio/evergreen) | 12,427 | MIT | 🌲 Evergreen React UI Framework by Segment |
| 11 | [unovue/shadcn-vue](https://github.com/unovue/shadcn-vue) | 10,921 | MIT | Vue port of shadcn-ui |
| 12 | [MudBlazor/MudBlazor](https://github.com/MudBlazor/MudBlazor) | 10,686 | MIT | Blazor Component Library based on Material Design principles. Do more with Blazo |
| 13 | [microsoft/fast](https://github.com/microsoft/fast) | 9,703 | NOASSERTION | The adaptive interface system for modern web experiences. |
| 14 | [vercel-labs/ui](https://github.com/vercel-labs/ui) | 9,101 | Apache-2.0 | A library of behaviors for agents to build and drive the next generation of user |
| 15 | [uber/baseweb](https://github.com/uber/baseweb) | 9,047 | MIT | A React Component library implementing the Base design language |
| 16 | [radix-ui/themes](https://github.com/radix-ui/themes) | 8,937 | MIT | Radix Themes is an open-source component library optimized for fast development, |
| 17 | [react95-io/React95](https://github.com/react95-io/React95) | 7,309 | MIT | 🌈🕹  Windows 95 style UI component library for React |
| 18 | [olton/metroui](https://github.com/olton/metroui) | 7,092 | MIT | A progressive front-end framework for creating high-performance responsive react |
| 19 | [unovue/reka-ui](https://github.com/unovue/reka-ui) | 7,011 | MIT | An open-source UI component library for building high-quality, accessible design |
| 20 | [petyosi/react-virtuoso](https://github.com/petyosi/react-virtuoso) | 6,492 | none | The most powerful virtual list component for React |
| 21 | [vmware-archive/clarity](https://github.com/vmware-archive/clarity) | 6,382 | MIT | Clarity is a scalable, accessible, customizable, open source design system built |
| 22 | [Shopify/polaris-react-archive](https://github.com/Shopify/polaris-react-archive) | 6,143 | NOASSERTION | Shopify's Polaris Design System - React implementation (Deprecated) |
| 23 | [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui) | 5,963 | NOASSERTION | A library of creative canvas components. Real HTML with WebGL effects running ov |
| 24 | [arco-design/arco-design](https://github.com/arco-design/arco-design) | 5,787 | MIT | A comprehensive React UI components library based on Arco Design |
| 25 | [knadh/oat](https://github.com/knadh/oat) | 5,741 | MIT | Ultra-lightweight, zero dependency, semantic HTML, CSS, JS UI library. ~10KB min |
| 26 | [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui) | 5,389 | none | React & React Native Components & Patterns (copy-paste components & patterns cra |
| 27 | [guokaigdg/animal-island-ui](https://github.com/guokaigdg/animal-island-ui) | 5,289 | MIT | A Kawaii React UI component library \| Vibe-coding friendly 一个可爱的 React UI 组件库 \| |
| 28 | [microsoft/fluentui-blazor](https://github.com/microsoft/fluentui-blazor) | 4,869 | MIT | Microsoft Fluent UI Blazor components library. For use with ASP.NET Core Blazor |
| 29 | [keenthemes/reui](https://github.com/keenthemes/reui) | 4,604 | MIT | Design-forward shadcn kit for interfaces that stand out. 1000+ free patterns! |
| 30 | [radzenhq/radzen-blazor](https://github.com/radzenhq/radzen-blazor) | 4,398 | MIT | Radzen Blazor is the most sophisticated free UI component library for Blazor: 16 |
| 31 | [melt-ui/melt-ui](https://github.com/melt-ui/melt-ui) | 4,193 | MIT | A set of headless, accessible component builders for Svelte. |
| 32 | [taiga-family/taiga-ui](https://github.com/taiga-family/taiga-ui) | 4,103 | Apache-2.0 | Angular components library for awesome people |
| 33 | [primer/react](https://github.com/primer/react) | 3,958 | MIT | An implementation of GitHub's Primer Design System using React |
| 34 | [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts) | 3,952 | MIT | UI Layouts isn’t just a library. It’s your complete front-end universe with comp |
| 35 | [fomantic/Fomantic-UI](https://github.com/fomantic/Fomantic-UI) | 3,772 | MIT | Fomantic-UI is the official community fork of Semantic-UI |
| 36 | [huntabyte/bits-ui](https://github.com/huntabyte/bits-ui) | 3,714 | MIT | The headless components for Svelte. |
| 37 | [Megabit/Blazorise](https://github.com/Megabit/Blazorise) | 3,537 | NOASSERTION | Blazorise is a component library built on top of Blazor with support for CSS fra |
| 38 | [ElemeFE/vue-amap](https://github.com/ElemeFE/vue-amap) | 3,373 | MIT | 🌍  基于 Vue 2.x 和高德地图的地图组件 |
| 39 | [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) | 3,327 | MIT | Design-system skills for Claude Code, Codex, Cursor, Copilot and Gemini CLI: DTC |
| 40 | [signerlabs/ShipSwift](https://github.com/signerlabs/ShipSwift) | 3,299 | MIT | Agent skills and an AI-native SwiftUI component library for iOS apps: animations |
| 41 | [Chainlift/liftkit](https://github.com/Chainlift/liftkit) | 3,273 | Apache-2.0 | The UI kit for React devs who want to have fun and get creative while keeping th |
| 42 | [arco-design/arco-design-vue](https://github.com/arco-design/arco-design-vue) | 3,127 | MIT | A Vue.js 3 UI Library based on Arco Design |
| 43 | [Charlie85270/tail-kit](https://github.com/Charlie85270/tail-kit) | 2,971 | MIT | Tail-kit is a free and open source components and templates kit fully coded with |
| 44 | [carbon-design-system/carbon-components-svelte](https://github.com/carbon-design-system/carbon-components-svelte) | 2,928 | Apache-2.0 | Svelte implementation of the Carbon Design System |
| 45 | [weui/react-weui](https://github.com/weui/react-weui) | 2,850 | none | weui for react |
| 46 | [themeselection/flyonui](https://github.com/themeselection/flyonui) | 2,549 | NOASSERTION | 🚀 The easiest, free and open-source Tailwind CSS component library with semantic |
| 47 | [primocms/primo](https://github.com/primocms/primo) | 2,388 | MIT | Build client-editable sites with Claude, Codex, Cursor, or whatever comes next. |
| 48 | [mlaursen/react-md](https://github.com/mlaursen/react-md) | 2,326 | MIT | React material design - An accessible React component library built from the Mat |
| 49 | [opentiny/tiny-vue](https://github.com/opentiny/tiny-vue) | 2,276 | MIT | TinyVue is an enterprise-class UI component library of OpenTiny community, suppo |
| 50 | [youzan/zent](https://github.com/youzan/zent) | 2,249 | MIT | A collection of essential UI components written with React. |

## 话题 `ui-components` 星标前 50（原始快照）
| # | 仓库 | 星标 | 许可证 | 描述 |
|---:|---|---:|---|---|
| 1 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 54,433 | NOASSERTION | The largest open-source library of animated, interactive, and customizable React |
| 2 | [ionic-team/ionic-framework](https://github.com/ionic-team/ionic-framework) | 52,818 | MIT | A powerful cross-platform UI toolkit for building native-quality iOS, Android, a |
| 3 | [Semantic-Org/Semantic-UI](https://github.com/Semantic-Org/Semantic-UI) | 50,974 | MIT | Semantic is a UI component framework based around useful principles from natural |
| 4 | [gradio-app/gradio](https://github.com/gradio-app/gradio) | 44,333 | Apache-2.0 | Build and share delightful machine learning apps, all in Python. 🌟 Star to suppo |
| 5 | [vuetifyjs/vuetify](https://github.com/vuetifyjs/vuetify) | 41,058 | NOASSERTION | 🐉 Vue Component Framework |
| 6 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,806 | MIT | Chakra UI is a component system for building SaaS products with speed ⚡️ |
| 7 | [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | 26,577 | NOASSERTION | Beautiful & consistent icon toolkit made by the community. Lucide is an open-sou |
| 8 | [react-native-elements/react-native-elements](https://github.com/react-native-elements/react-native-elements) | 25,872 | MIT | Cross-Platform React Native UI Toolkit |
| 9 | [GeekyAnts/NativeBase](https://github.com/GeekyAnts/NativeBase) | 20,360 | MIT | Mobile-first, accessible components for React Native & Web to build consistent U |
| 10 | [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19,828 | MIT | Radix Primitives is an open-source UI component library for building high-qualit |
| 11 | [tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui) | 18,644 | MIT | A Vue 3 Component Library. Fairly Complete. Theme Customizable. Uses TypeScript. |
| 12 | [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | 16,144 | Apache-2.0 | A collection of libraries and tools that help you build adaptive, accessible, an |
| 13 | [marko-js/marko](https://github.com/marko-js/marko) | 14,487 | MIT | A declarative, HTML-based language that makes building web apps fun |
| 14 | [Tencent/QMUI_Android](https://github.com/Tencent/QMUI_Android) | 14,473 | NOASSERTION | 提高 Android UI 开发效率的 UI 库 |
| 15 | [tamagui/tamagui](https://github.com/tamagui/tamagui) | 14,340 | MIT | Style React fast with 100% parity on React Native, an optional UI kit, and optim |
| 16 | [assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui) | 13,670 | MIT | Typescript/React Library for AI Chat 💬🚀 |
| 17 | [mdbootstrap/TW-Elements](https://github.com/mdbootstrap/TW-Elements) | 13,197 | MIT | 𝙃𝙪𝙜𝙚 collection of Tailwind MIT licensed (free) components, sections and templat |
| 18 | [primer/css](https://github.com/primer/css) | 13,065 | MIT | Primer is GitHub's design system. This is the CSS implementation |
| 19 | [segmentio/evergreen](https://github.com/segmentio/evergreen) | 12,427 | MIT | 🌲 Evergreen React UI Framework by Segment |
| 20 | [tambo-ai/tambo](https://github.com/tambo-ai/tambo) | 11,235 | MIT | Generative UI SDK for React |
| 21 | [epicmaxco/vuestic-admin](https://github.com/epicmaxco/vuestic-admin) | 10,954 | MIT | Vuestic Admin is an open-source, ready-to-use admin template suite designed for |
| 22 | [MudBlazor/MudBlazor](https://github.com/MudBlazor/MudBlazor) | 10,686 | MIT | Blazor Component Library based on Material Design principles. Do more with Blazo |
| 23 | [wix/react-native-calendars](https://github.com/wix/react-native-calendars) | 10,331 | MIT | React Native Calendar Components 🗓️ 📆 |
| 24 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9,419 | MIT | Open-source UI component library and front-end development framework based on Ta |
| 25 | [NG-ZORRO/ng-zorro-antd](https://github.com/NG-ZORRO/ng-zorro-antd) | 9,202 | MIT | Angular UI Component Library based on Ant Design |
| 26 | [radix-ui/themes](https://github.com/radix-ui/themes) | 8,937 | MIT | Radix Themes is an open-source component library optimized for fast development, |
| 27 | [mertJF/tailblocks](https://github.com/mertJF/tailblocks) | 8,871 | MIT | Ready-to-use Tailwind CSS blocks. |
| 28 | [IBAnimatable/IBAnimatable](https://github.com/IBAnimatable/IBAnimatable) | 8,640 | MIT | Design and prototype customized UI, interaction, navigation, transition and anim |
| 29 | [primefaces/primereact](https://github.com/primefaces/primereact) | 8,309 | MIT | The Most Complete React UI Component Library |
| 30 | [MengTo/threeui](https://github.com/MengTo/threeui) | 7,804 | MIT | Open-source ThreeUI Community catalog with live interactive components and compl |
| 31 | [SwiftKickMobile/SwiftMessages](https://github.com/SwiftKickMobile/SwiftMessages) | 7,549 | MIT | A very flexible message bar for UIKit and SwiftUI. |
| 32 | [Tencent/QMUI_iOS](https://github.com/Tencent/QMUI_iOS) | 7,193 | NOASSERTION | QMUI iOS——致力于提高项目 UI 开发效率的解决方案 |
| 33 | [jverdi/JVFloatLabeledTextField](https://github.com/jverdi/JVFloatLabeledTextField) | 7,125 | MIT | UITextField subclass with floating labels - inspired by Matt D. Smith's design: |
| 34 | [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) | 7,119 | MIT | Open-source glass controls for React: every button, switch and slider is a refra |
| 35 | [21st-dev/magic-mcp](https://github.com/21st-dev/magic-mcp) | 7,093 | ISC | It's like v0, but in your Cursor / Claude Code / Windsurf: search 10,000+ React/ |
| 36 | [unovue/reka-ui](https://github.com/unovue/reka-ui) | 7,011 | MIT | An open-source UI component library for building high-quality, accessible design |
| 37 | [golden-layout/golden-layout](https://github.com/golden-layout/golden-layout) | 6,723 | MIT | A multi window layout manager for webapps |
| 38 | [ChartsCSS/charts.css](https://github.com/ChartsCSS/charts.css) | 6,587 | MIT | Open source CSS framework for data visualization. |
| 39 | [htmlstreamofficial/preline](https://github.com/htmlstreamofficial/preline) | 6,569 | NOASSERTION | Preline UI is an open-source set of prebuilt UI components based on the utility- |
| 40 | [knadh/oat](https://github.com/knadh/oat) | 5,741 | MIT | Ultra-lightweight, zero dependency, semantic HTML, CSS, JS UI library. ~10KB min |
| 41 | [serafimcloud/21st](https://github.com/serafimcloud/21st) | 5,685 | MIT | npm for design engineers: largest marketplace of shadcn/ui-based React Tailwind |
| 42 | [jpush/aurora-imui](https://github.com/jpush/aurora-imui) | 5,681 | MIT | General IM UI components. Android/iOS/RectNative ready.  通用 IM 聊天 UI 组件，已经同时支持 A |
| 43 | [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui) | 5,389 | none | React & React Native Components & Patterns (copy-paste components & patterns cra |
| 44 | [chakra-ui/zag](https://github.com/chakra-ui/zag) | 5,320 | MIT | Build your design system in React, Solid, Vue, Svelte or Vanilla. Powered by fin |
| 45 | [guokaigdg/animal-island-ui](https://github.com/guokaigdg/animal-island-ui) | 5,289 | MIT | A Kawaii React UI component library \| Vibe-coding friendly 一个可爱的 React UI 组件库 \| |
| 46 | [unovue/inspira-ui](https://github.com/unovue/inspira-ui) | 5,141 | MIT | Build beautiful website using Vue & Nuxt. |
| 47 | [xuexiangjys/XUI](https://github.com/xuexiangjys/XUI) | 5,072 | Apache-2.0 | 💍A simple and elegant Android native UI framework, free your hands! (一个简洁而优雅的And |
| 48 | [appbaseio/reactivesearch](https://github.com/appbaseio/reactivesearch) | 4,921 | Apache-2.0 | Search UI components for React and Vue |
| 49 | [ant-design/pro-components](https://github.com/ant-design/pro-components) | 4,870 | MIT | 🏆 Use Ant Design like a Pro! |
| 50 | [searchkit/searchkit](https://github.com/searchkit/searchkit) | 4,867 | Apache-2.0 | React + Vue Search UI for Elasticsearch & Opensearch. Compatible with Algolia's |

## 话题 `design-tokens` 星标前 50（原始快照）
| # | 仓库 | 星标 | 许可证 | 描述 |
|---:|---|---:|---|---|
| 1 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 141,856 | MIT | A collection of DESIGN.md files analysis by popular brand design systems. Drop o |
| 2 | [chakra-ui/panda](https://github.com/chakra-ui/panda) | 6,276 | MIT | 🐼 Universal, Type-Safe, CSS-in-JS Framework for Design Systems ⚡️ |
| 3 | [Shopify/polaris-react-archive](https://github.com/Shopify/polaris-react-archive) | 6,143 | NOASSERTION | Shopify's Polaris Design System - React implementation (Deprecated) |
| 4 | [system-ui/theme-ui](https://github.com/system-ui/theme-ui) | 5,410 | MIT | Build consistent, themeable React apps based on constraint-based design principl |
| 5 | [Manavarya09/design-extract](https://github.com/Manavarya09/design-extract) | 5,346 | MIT | Extract any website's complete design system with one command. DTCG tokens, sema |
| 6 | [style-dictionary/style-dictionary](https://github.com/style-dictionary/style-dictionary) | 4,946 | Apache-2.0 | A build system for creating cross-platform styles. |
| 7 | [dembrandt/dembrandt](https://github.com/dembrandt/dembrandt) | 4,314 | MIT | Extract any website’s design system into tokens in seconds: logo, colors, typogr |
| 8 | [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) | 3,327 | MIT | Design-system skills for Claude Code, Codex, Cursor, Copilot and Gemini CLI: DTC |
| 9 | [itmeo/webgradients](https://github.com/itmeo/webgradients) | 2,512 | MIT | 180 free CSS3, Figma, Sketch & PSD gradients — plus a JSON dataset for design to |
| 10 | [zanwei/design-dna](https://github.com/zanwei/design-dna) | 2,245 | MIT | Turn reference UIs (images, screenshots, URLs) into quantified Design DNA JSON—t |
| 11 | [design-tokens/community-group](https://github.com/design-tokens/community-group) | 2,207 | NOASSERTION | This is the official DTCG repository for the design tokens site and specificatio |
| 12 | [salesforce-ux/theo](https://github.com/salesforce-ux/theo) | 1,989 | BSD-3-Clause | Theo is a an abstraction for transforming and formatting Design Tokens |
| 13 | [tokens-studio/figma-plugin](https://github.com/tokens-studio/figma-plugin) | 1,639 | MIT | Official repository of the plugin 'Tokens Studio for Figma' (Figma Tokens) |
| 14 | [sturobson/Awesome-Design-Tokens](https://github.com/sturobson/Awesome-Design-Tokens) | 1,298 | Unlicense | A list of resources on all things to do with Design Tokens |
| 15 | [feimacode/open-design-agent-kit](https://github.com/feimacode/open-design-agent-kit) | 1,271 | MIT | Make posters, social posts, slides and landing pages in the coding agent or chat |
| 16 | [diez/diez](https://github.com/diez/diez) | 1,238 | NOASSERTION | The Design Token Framework — Adopt a unified design language across platforms, c |
| 17 | [lukasoppermann/design-tokens](https://github.com/lukasoppermann/design-tokens) | 1,132 | MIT | 🎨 Figma plugin to export design tokens to json in an amazon style dictionary com |
| 18 | [bitjaru/styleseed](https://github.com/bitjaru/styleseed) | 1,106 | MIT | Open-source design-method engine for Claude Code, Codex & Cursor. One agent skil |
| 19 | [AnxForever/stylekit](https://github.com/AnxForever/stylekit) | 1,024 | MIT | StyleKit（stylekit.top）— curated web & UI design styles with copy-ready AI prompt |
| 20 | [klaufel/awesome-design-systems](https://github.com/klaufel/awesome-design-systems) | 918 | CC0-1.0 | 📒 A curated list of bookmarks, resources and articles about design systems focus |
| 21 | [mikaelvesavuori/figmagic](https://github.com/mikaelvesavuori/figmagic) | 861 | MIT | Figmagic is the missing piece between DevOps and design: Generate design tokens, |
| 22 | [patternfly/patternfly-react](https://github.com/patternfly/patternfly-react) | 859 | MIT | A set of React components for the PatternFly project. |
| 23 | [mocasus/unprompted](https://github.com/mocasus/unprompted) | 734 | MIT | Art-directed web design engine & anti-slop filter for AI coding agents: 7 WCAG-c |
| 24 | [arla6ka/design.how](https://github.com/arla6ka/design.how) | 711 | MIT | Design systems, skills and visuals for coding agents |
| 25 | [Tahul/pinceau](https://github.com/Tahul/pinceau) | 688 | MIT | 🖌️ Make your <script> lighter and your <style> smarter |
| 26 | [UX-and-I/storybook-design-token](https://github.com/UX-and-I/storybook-design-token) | 685 | MIT | Display design token documentation generated from your stylesheets and icon file |
| 27 | [Meliwat/awesome-ios-design-md](https://github.com/Meliwat/awesome-ios-design-md) | 677 | MIT | 200 production-grade DESIGN.md design systems for the world's best apps. Framewo |
| 28 | [kwakseongjae/oh-my-design](https://github.com/kwakseongjae/oh-my-design) | 675 | MIT | Give your AI coding agent a design system. One command installs 500+ quality-gra |
| 29 | [Railly/tinte](https://github.com/Railly/tinte) | 639 | MIT | Compile your design system into an Agent Plugin. Extract an identity from any re |
| 30 | [marvkr/better-design](https://github.com/marvkr/better-design) | 636 | MIT | Open-source design MCP server and shadcn/ui registry: every Better Design design |
| 31 | [edisonmbli/refactoring-ui-skill](https://github.com/edisonmbli/refactoring-ui-skill) | 620 | NOASSERTION | Unofficial Claude Skill derived from the book Refactoring UI — a design rulebook |
| 32 | [fatihaydost/brand-identity-skill](https://github.com/fatihaydost/brand-identity-skill) | 593 | MIT | A Claude Code skill that designs a brand identity as one system: logo, typograph |
| 33 | [components-ai/css.gui](https://github.com/components-ai/css.gui) | 583 | MIT | Visual development environment for CSS |
| 34 | [sinanata/unity-ui-toolkit-design-system](https://github.com/sinanata/unity-ui-toolkit-design-system) | 581 | MIT | Drop-in design system for Unity 6 UI Toolkit (UIDocument + PanelRenderer, UXML + |
| 35 | [system-ui/theme-specification](https://github.com/system-ui/theme-specification) | 551 | none | A specification for defining theme objects & design tokens for use with UI compo |
| 36 | [VoltAgent/official-design-md](https://github.com/VoltAgent/official-design-md) | 545 | MIT | Official DESIGN.md files published by companies themselves. First-party design s |
| 37 | [mrmartineau/design-system-utils](https://github.com/mrmartineau/design-system-utils) | 542 | MIT | 👩‍🎨 Access your design tokens with ease |
| 38 | [hashicorp/design-system](https://github.com/hashicorp/design-system) | 522 | MPL-2.0 | Helios Design System |
| 39 | [terrazzoapp/terrazzo](https://github.com/terrazzoapp/terrazzo) | 513 | MIT | Use DTCG tokens JSON to generate code for web, mobile, native apps, and more |
| 40 | [skydashnet/material-design-3-ui-skill](https://github.com/skydashnet/material-design-3-ui-skill) | 497 | MIT | A reusable Agent Skill for designing, reviewing, and implementing UI/UX with Goo |
| 41 | [ardov/huetone](https://github.com/ardov/huetone) | 461 | MIT | A tool to create accessible color systems |
| 42 | [primer/primitives](https://github.com/primer/primitives) | 428 | MIT | Color, typography, and spacing primitives in json. |
| 43 | [arvindrk/extract-design-system](https://github.com/arvindrk/extract-design-system) | 403 | MIT | Extract design tokens (colors, typography, spacing, border radius, shadows) from |
| 44 | [realchendahuang/tonenote](https://github.com/realchendahuang/tonenote) | 333 | MIT | Open-source Brand House Design System (React 19, Tailwind CSS v4, Base UI) — 90/ |
| 45 | [Decathlon/vitamin-web](https://github.com/Decathlon/vitamin-web) | 289 | Apache-2.0 | Decathlon Design System UI components for web applications |
| 46 | [material-foundation/material-tokens](https://github.com/material-foundation/material-tokens) | 285 | Apache-2.0 | Material Design DSP |
| 47 | [uxKero/anydesign](https://github.com/uxKero/anydesign) | 271 | MIT | Claude skill that analyzes images, websites, and Figma files and generates a str |
| 48 | [dembrandt/dembrandt-skills](https://github.com/dembrandt/dembrandt-skills) | 264 | MIT | Senior-level UX and design-system knowledge, packaged so your AI agent applies i |
| 49 | [madebymustafa/design-taste](https://github.com/madebymustafa/design-taste) | 258 | MIT | 24 open-source agent skills that turn taste into instructions — ten genre identi |
| 50 | [ckryptickunal/OpenDesigner](https://github.com/ckryptickunal/OpenDesigner) | 250 | MIT | A free, open-source add-on for Claude, ChatGPT, Codex and Cursor that turns a fe |

