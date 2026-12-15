# React API 参考

npm 包 `react-quanttide-course`，当前版本 `0.1.0-alpha.3`（alpha）。入口 `dist/index.js`，类型 `dist/index.d.ts`。

本包只放课程领域两个 Lite 共用的 React 展示组件；领域模型、清单取法与课程服务客户端在核心包 [`quanttide-course`](./typescript.md)。只有一个使用方需要的页面结构、路由和 CSS 留在使用方。

```bash
npm install react-quanttide-course react
```

## 导出总览

| 符号 | 说明 |
|------|------|
| `Markdown` | 极简 Markdown 渲染（标题、段落、列表、粗体、行内代码） |
| `ContentGate` | 内容闸门：加载中 / 失败可重试 / 就绪三段式，装载与缓存由使用方注入 |
| `LessonPlayer` | 课时播放器：按 `LessonContent / Scene / Criterion` 渲染分步正文、步骤、救援与验收 |

类型：`ContentGateProps`、`LessonPlayerProps`。

## 组件

### Markdown

```tsx
import { Markdown } from 'react-quanttide-course'

<Markdown text={scene.body ?? ''} />
```

只覆盖正文实际用到的语法：标题、段落、无序/有序列表、`**粗体**`、`` `行内代码`。未覆盖的语法按普通文本输出，不丢内容；不引第三方渲染器。

### ContentGate

```tsx
import { ContentGate } from 'react-quanttide-course'

<ContentGate hasContent={hasContent} load={loadContent} reload={reloadContent}>
  <App />
</ContentGate>
```

| 属性 | 类型 | 说明 |
|------|------|------|
| `hasContent` | `() => boolean` | 内容是否就绪（命中缓存时直接渲染子节点） |
| `load` | `() => Promise<unknown>` | 首次装载 |
| `reload` | `() => Promise<unknown>` | 失败后的重试装载 |
| `loadingText` | `string?` | 装载中提示，默认「正在加载课程内容…」 |
| `errorMessage` | `(error: unknown) => string` | 失败文案转换；缺省取 `Error.message`，再兜底通用文案 |
| `children` | `ReactNode` | 内容就绪后渲染的子树 |

### LessonPlayer

```tsx
import { LessonPlayer } from 'react-quanttide-course'

<LessonPlayer lesson={lesson} scenes={scenes} criteria={criteria} />
```

| 属性 | 类型 | 说明 |
|------|------|------|
| `lesson` | `LessonContent` | 课程服务返回的课时内容 |
| `scenes` | `Scene[]` | 课时下的场景，按服务端 `sortOrder` 顺序 |
| `criteria` | `Criterion[]` | 课时级 + 场景级验收标准 |

一次只渲染一个场景：视频、Markdown 正文、操作步骤、验证提示、救援方案、场景验收；走完所有场景后进入课时验收（课时级验收标准、判定方式、未通过处置），可回退与重看。

组件只输出类名，不内联样式；页面结构、路由与 CSS 由使用方提供。

## 版本与发布

npm 版本不带 `v` 前缀；发布 tag 为 `react/vX.Y.Z`。依赖 `quanttide-course` 的版本随核心包升级同改。

当前 `0.1.0-alpha.3`。
