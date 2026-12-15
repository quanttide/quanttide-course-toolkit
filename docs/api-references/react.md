# React API 参考

npm 包 `react-quanttide-course`，当前版本 `0.1.0`（正式版）。入口 `dist/index.js`，类型 `dist/index.d.ts`。

本包只放课程领域两个 Lite 共用的 React 展示组件；领域模型、清单取法与课程服务客户端在核心包 [`quanttide-course`](./typescript.md)。只有一个使用方需要的页面结构、路由和 CSS 留在使用方。

```bash
npm install react-quanttide-course react
```

## 导出总览

| 符号 | 说明 |
|------|------|
| `ContentGate` | 内容闸门：基于 `swr` 的加载中 / 失败可重试 / 就绪三段式，缓存与去重由 SWR 负责 |
| `LessonContentView` | 课时内容展示：按 `LessonContent / Scene / Criterion` 渲染分步正文、步骤、救援与验收；正文由 `react-markdown` + `remark-gfm` 渲染 |

类型：`ContentGateProps`、`LessonContentViewProps`。

## 组件

### ContentGate

```tsx
import { ContentGate } from 'react-quanttide-course'

<ContentGate queryKey="course-content" fetcher={fetchContent} fallbackData={initialContent}>
  <App />
</ContentGate>
```

装载、失败重试、缓存与请求去重由社区库 `swr` 负责，本组件只做三段式呈现。

| 属性 | 类型 | 说明 |
|------|------|------|
| `queryKey` | `Key` | SWR 缓存键 |
| `fetcher` | `() => Promise<T>` | 装载函数 |
| `fallbackData` | `T?` | 已就绪时的初始数据，命中时直接渲染不再请求 |
| `loadingText` | `string?` | 装载中提示，默认「正在加载课程内容…」 |
| `errorMessage` | `(error: unknown) => string` | 失败文案转换；缺省取 `Error.message`，再兜底通用文案 |
| `children` | `ReactNode \| ((data: T) => ReactNode)` | 就绪后的内容 |

### LessonContentView

```tsx
import { LessonContentView } from 'react-quanttide-course'

<LessonContentView lesson={lesson} scenes={scenes} criteria={criteria} />
```

| 属性 | 类型 | 说明 |
|------|------|------|
| `lesson` | `LessonContent` | 课程服务返回的课时内容 |
| `scenes` | `Scene[]` | 课时下的场景，按服务端 `sortOrder` 顺序 |
| `criteria` | `Criterion[]` | 课时级 + 场景级验收标准 |

一次只渲染一个场景：视频、Markdown 正文、操作步骤、验证提示、救援方案、场景验收；走完所有场景后进入课时验收（课时级验收标准、判定方式、未通过处置），可回退与重看。

本版按场景顺序线性步进，暂不渲染 `Scene.choices` 分支选项。

Markdown 正文由 `react-markdown` 渲染，GFM 语法（表格、删除线、任务列表）由 `remark-gfm` 支持；不自实现渲染器。

组件只输出类名，不内联样式；页面结构、路由与 CSS 由使用方提供。

## 版本与发布

npm 版本不带 `v` 前缀；发布 tag 为 `react/vX.Y.Z`。依赖 `quanttide-course` 的版本随核心包升级同改。

当前 `0.1.0`。
