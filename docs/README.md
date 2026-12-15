# 量潮课程研发标准库文档

本目录是 `quanttide-course-toolkit` 的 MyST 文档站源文件，发布到 GitHub Pages。读者是课程云、课堂与各端的接入方，以及维护契约与实现的开发者。

## 结构

- `api-references/`：Go、TypeScript、React、Dart 与 Rust 包的模型、函数签名、路由与失败语义。
- `index.md`：站点首页与入口导航。
- `myst.yml`：站点标题、描述与目录配置。

## 本地构建

需要 Node.js 22 与 MyST：

```bash
npm install -g mystmd
cd docs
myst start
```

构建静态页用 `myst build --html`，产物在 `docs/_build/html`。

## 部署

推送 `docs/**` 到 `main` 会触发 `.github/workflows/deploy-docs.yml`，构建后部署到 GitHub Pages。

## 版本

文档站按 scope 发版，tag 形如 `docs/vX.Y.Z`。版本号以最新的 `docs/*` tag 为准；没有 tag 时，变更记在 `CHANGELOG.md` 的 `[Unreleased]` 下。
