# react-quanttide-course

量潮课程领域的 React 绑定：把课程云 Lite 与课堂 Lite 共用的展示组件收成一个包。

分层约定：领域模型、清单取法在核心包 [`quanttide-course`](../typescript)；本包只放 React 展示组件。只有一个使用方需要的页面结构、路由和 CSS 留在使用方。

## 安装

```bash
npm install react-quanttide-course react
```

## 使用

```tsx
import { ContentGate, LessonContentView } from "react-quanttide-course";

<LessonContentView lesson={lesson} scenes={scenes} criteria={criteria} />;

<ContentGate queryKey="course-content" fetcher={fetchContent} fallbackData={initialContent}>
  <App />
</ContentGate>;
```

## 导出

| 符号 | 说明 |
|------|------|
| `ContentGate` | 内容闸门：基于 `swr` 的加载中 / 失败可重试 / 就绪三段式，缓存与去重由 SWR 负责 |
| `LessonContentView` | 课时内容展示：按 `LessonContent / Scene / Criterion` 渲染分步正文、步骤、救援与课时验收；正文用 `react-markdown` 渲染 |

## 开发

```bash
npm install
npm run typecheck
npm test
npm run build
```

## 发布

推送 `react/vX.Y.Z` tag 触发 `.github/workflows/release-react.yml`（质量门校验 tag ↔ `package.json` ↔ CHANGELOG，再发布）。依赖 `quanttide-course` 的版本随语言核心包升级同改。

## 许可

[Apache License 2.0](./LICENSE)
