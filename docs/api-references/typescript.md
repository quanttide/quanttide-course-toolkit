# TypeScript API 参考

> **已废弃**：本组件已停止维护，待重新设计后再使用。`0.1.0` 及之前的接口仅作历史记录保留，不再作为接入依据。

npm 包 `quanttide-course`，当前版本 `0.1.0`（正式版）。入口 `dist/index.js`，类型 `dist/index.d.ts`。

本包覆盖课程云的四个核心实体——课程 `Course`、课时 `Lesson` / `LessonContent`、场景 `Scene`、验收标准 `Criterion`——以及课程清单取法与课程服务客户端。

```bash
npm install quanttide-course
```

## 领域边界

本包只承载**课程云**事实源模型：

| 归属 | 实体 | 说明 |
|------|------|------|
| 课程云（qtcloud-course） | `Course`、`Lesson`、`Scene`、`Criterion` | 本包全部内容 |
| 学习云 | 班级、报名、学员任务进度与提交 | 不在本包；由学习云维护 |
| 众包（crowd） | 任务定义与任务进度 | 不在本包；由众包域维护 |
| qtclass-provider | 课堂展示投影、示例、聚合 `/content` | 不在本包；qtclass 复用课程云类型与模型 |

课堂课程/课时是课程云实体的展示投影，通过 `sourceCourseId` / `sourceLessonId` 回指课程云 ID；课程键为课程云 `Course.name`。

## 模块布局

实体按领域分模块，对外统一从包根导出：

```
src/
├── index.ts             # 统一入口
├── course/
│   ├── models.ts        # Course、Level、LevelGroup、CourseList
│   ├── catalog.ts       # 课程清单取法
│   └── client.ts        # CourseClient（课程服务客户端）
├── lesson/
│   ├── models.ts        # Lesson、LessonContent
│   └── catalog.ts       # 课时清单取法
├── scene/
│   └── models.ts        # Scene、Step、Choice、Fallback
└── criterion/
    └── models.ts        # Criterion
```

## 导出总览

常量：`LEVELS`。

类：`CourseClient`。

类型：`CourseId`、`CourseKey`、`LessonId`、`CriterionId`、`Level`、`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`、`Fallback`、`Step`、`Choice`、`LevelGroup`、`CourseList`、`CourseClientOptions`。

函数：`allCourses`、`lessonsOf`、`groupByLevel`、`getCourse`、`getLesson`、`lessonSlug`、`loadCourseList`、`parseCourseList`。

## 标识与命名约定

| 类型/字段 | 含义 |
|-----------|------|
| `CourseId` / `Course.id` | 课程云课程 UUID，跨系统认课用，与路由短名分开 |
| `CourseKey` / `Course.name` | 课程路由短名（课程键），与显示名 `title` 分开 |
| `LessonId` / `Lesson.id` | 课程服务里的课时 ID；只有结构化正文的课时才有 |
| `CriterionId` / `Criterion.id` | 验收标准实体 ID，学习云 completion.criterion_id 直连 |

## 模型

字段与仓库根 `tests/schemas/` 的契约体系一一对应。课程与课时的单一事实源是课程清单：`Lesson` 带 `courseId`，课时不在 `Course` 上序列化。

### 课程

```ts
type Level = '通识' | '学科' | '领域' | '职业'

interface Course {
  id: CourseId
  title: string
  name: CourseKey
  level: Level
  description: string
}

interface LevelGroup {
  level: Level
  courses: Course[]
}

interface CourseList {
  courses: Course[]
  lessons: Lesson[]
}
```

### 课时

`Lesson` 是清单里的课时条目，`LessonContent` 是课程服务返回的课时内容，两者不是同一种读法。

```ts
interface Lesson {
  title: string
  id?: LessonId        // 结构化正文（走课程服务）才有；成品课件课时没有
  courseId: CourseId
  content: string      // 课件路径，相对课程仓 profile 目录
}

interface LessonContent {
  id: LessonId
  courseId: CourseId
  title: string
  description?: string
  sortOrder?: number
  status?: string
  method?: string
  onFail?: string
  criteria?: CriterionId[]   // 课时级验收标准 ID 引用
}
```

### 场景

```ts
interface Fallback {
  title: string
  description: string
}

interface Step {
  order: number
  content: string
}

interface Choice {
  label: string
  targetSceneId: string
}

interface Scene {
  id: string
  lessonId: LessonId
  title?: string
  slug: string
  videoUrl?: string          // 视频场景填写；图文场景省略，不用空字符串表示缺失
  body?: string              // 场景正文（Markdown）
  steps?: Step[]
  verifyTip?: string
  fallback?: Fallback
  choices: Choice[]
  sortOrder?: number
  criteria?: CriterionId[]   // 引用 Criterion 实体 ID，不是文本摘要
}
```

### 验收标准

```ts
interface Criterion {
  id: CriterionId
  lessonId: LessonId
  sceneId?: string           // 空表示课时级验收标准
  title: string
  description: string
}
```

## 常量

| 符号 | 值 | 说明 |
|------|----|------|
| `LEVELS` | `['通识', '学科', '领域', '职业']` | 课程四段的先后顺序 |

## 函数

### 课程清单

| 函数 | 签名 | 说明 |
|------|------|------|
| `allCourses` | `(list: CourseList) => Course[]` | 全部课程 |
| `groupByLevel` | `(list: CourseList) => LevelGroup[]` | 按 `LEVELS` 顺序分组，空段不出现在结果里 |
| `getCourse` | `(list: CourseList, name: string) => Course \| undefined` | 按课程键找课程 |
| `loadCourseList` | `(url?: string) => Promise<CourseList>` | 取课程清单并校验；默认取同源 `/courses.json` |
| `parseCourseList` | `(data: unknown) => CourseList` | 校验两张表存在；缺表抛「课程清单格式不对」 |

### 课时清单

| 函数 | 签名 | 说明 |
|------|------|------|
| `lessonsOf` | `(list: CourseList, course: Course) => Lesson[]` | 这门课的课时，按清单顺序 |
| `lessonSlug` | `(content: string) => string` | 课时落位：嵌套目录取课时目录名，平铺课件取文件名 |
| `getLesson` | `(lessons: Lesson[], lessonSlugValue: string) => Lesson \| undefined` | 按路由里的课时 slug 找课时 |

## CourseClient

课程服务客户端，按课时 ID 访问课时详情、场景与验收标准：

```ts
interface CourseClientOptions {
  baseUrl?: string // 默认同源空串
}

class CourseClient {
  constructor(options?: CourseClientOptions)
  fetchLesson(lessonId: string): Promise<LessonContent>
  fetchScenes(lessonId: string): Promise<Scene[]>
  fetchCriteria(lessonId: string): Promise<Criterion[]>
}
```

构造时去掉 `baseUrl` 尾部 `/`；`lessonId` 用 `encodeURIComponent` 编码后拼路径；请求带 `Accept: application/json`。

| 方法 | 端点 | 说明 |
|------|------|------|
| `fetchLesson` | `GET /lessons/{id}` | 课时内容；不存在时抛错，由调用方展示错误或按业务决定是否回退成品课件 |
| `fetchScenes` | `GET /lessons/{id}/scenes` | 课时下的场景，服务端已按 `sortOrder` 升序 |
| `fetchCriteria` | `GET /lessons/{id}/criteria` | 课时级 + 场景级验收标准 |

失败语义：非 2xx 抛 `Error('课程服务返回 <status>')`；网络错误由 `fetch` 原样抛出。

## 典型流程

```ts
import { CourseClient, getCourse, getLesson, lessonsOf, loadCourseList } from 'quanttide-course'

const list = await loadCourseList()
const course = getCourse(list, 'production-internship')
const lessons = course ? lessonsOf(list, course) : []
const lesson = getLesson(lessons, 'lesson1-story')
const client = new CourseClient({ baseUrl: 'https://api.quanttide.com/qtcloud-course' })
const [detail, scenes, criteria] = lesson?.id
  ? await Promise.all([
      client.fetchLesson(lesson.id),
      client.fetchScenes(lesson.id),
      client.fetchCriteria(lesson.id),
    ])
  : []
```

## 失败语义与空值约定

- 可选字段缺失用 `undefined`（JSON 中省略），不用空字符串代替业务上的“没有”；`Scene.videoUrl` 即为可选示例。
- 场景/课时的 `criteria` 只存 `Criterion` 实体 ID，不存文本摘要；Criterion 实体通过 `fetchCriteria` 获取。
- 清单缺少 `courses` 或 `lessons` 时立即抛错，不猜字段。

## 版本与发布

npm 版本不带 `v` 前缀；发布 tag 为 `typescript/vX.Y.Z`。版本节奏：从 `0.1.0-alpha.1` 起进入 qtcloud-course，问题按 alpha 递增；完成后升 `0.1.0-beta.1` 进入 qtclass 实施；通过后发 `0.1.0-rc.1`；正式版前审查修订为 `0.1.0-rc.2`；按领域边界修订为 `0.1.0-rc.3`；按实体拆分模块修订为 `0.1.0-rc.4`；`LessonDetail` 更名为 `LessonContent` 修订为 `0.1.0-rc.5`；本参考文档确认后发正式版。

当前 `0.1.0`，本文件随正式版定稿。
