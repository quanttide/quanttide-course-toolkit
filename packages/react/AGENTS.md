# AGENTS.md

## 提交约定

参见 [quanttide-data-toolkit AGENTS.md](https://github.com/quanttide/quanttide-data-toolkit/blob/main/AGENTS.md) 的提交规范。

## 包约定

- 本包只放课程领域两个 Lite 共用的 React 展示组件，领域模型与取数逻辑归 TypeScript 核心包 `quanttide-course`。
- 只有一个使用方需要的页面结构、路由和 CSS 留在使用方，不进包。
- 改动后必须跑绿：`npm ci && npm run typecheck && npm test && npm run build`。
- 发布 tag 为 `react/vX.Y.Z`，npm 版本号不带 `v` 前缀；当前 `0.1.0-alpha.3`。
