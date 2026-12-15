# TypeScript API 参考

npm 包 `quanttide-course`，当前版本 `0.1.0-rc.2`（候选版，待确认）。入口 `dist/index.js`，类型 `dist/index.d.ts`。覆盖课程云契约、学习云契约与 qtclass 课堂展示契约。

```bash
npm install quanttide-course
```

## 事实源与模块边界

本包是访问和解释数据的客户端契约，不是第三个内容事实源：

| 归属 | 模块 | 实体 | 说明 |
|------|------|------|------|
| 课程云（qtcloud-course） | `course/` | `Course`、`Lesson`、`Scene`、`Criterion` | 课程与课时清单、场景正文、验收标准的单一事实源 |
| 学习云 | `learning/` | `Cohort`、`Enrollment`、`TaskProgress`、`TaskSubmission` | 班级、报名、学员任务进度与提交；当前随 `/content` 下发快照 |
| qtclass-provider | `classroom/` | `ClassroomCourse`、`ClassroomLesson`、`Example`、`Task`、`Content` | 课堂展示投影、示例、任务定义、聚合载荷、校验与客户端 |

- 课堂课程/课时是展示投影，带来源标识关联课程云实体：`ClassroomCourse.sourceCourseId` → `Course.id`，`ClassroomLesson.sourceLessonId` → `Lesson.id`。
- 班级不是课程云实体，也不是 qtclass 内容事实源；它归学习云，当前由 provider 随 `/content` 下发快照。
- 任务定义（`Task`）不含学员状态；学员进度（`TaskProgress`）与提交（`TaskSubmission`）归学习云。

## 导出总览

常量：`LEVELS`、`COHORT_STATUS_LABEL`、`TASK_STATUSES`、`SUPPORTED_CONTENT_VERSION`。

类：`CourseClient`、`ClassroomClient`、`ContentError`。

类型：`CourseId`、`CourseKey`、`CriterionId`、`Level`、`Course`、`Lesson`、`LessonDetail`、`Scene`、`Criterion`、`Fallback`、`Step`、`Choice`、`LevelGroup`、`CourseList`、`CohortStatus`、`Cohort`、`Enrollment`、`TaskStatus`、`TaskProgress`、`TaskSubmission`、`LearningSnapshot`、`ClassroomCourse`、`ClassroomLesson`、`Difficulty`、`Example`、`Task`、`TaskDetail`、`LessonStatus`、`LessonStep`、`LessonBlock`、`Content`、`ContentErrorKind`、`CourseClientOptions`、`ClassroomClientOptions`。

函数：`allCourses`、`lessonsOf`、`groupByLevel`、`getCourse`、`getLesson`、`lessonSlug`、`loadCourseList`、`parseCourseList`、`allCohorts`、`cohortsOf`、`cohortById`、`allTaskProgress`、`taskProgressOf`、`statusLabel`、`allClassroomCourses`、`classroomCourseBySlug`、`examplesOf`、`allClassroomLessons`、`classroomLessonByName`、`publishedClassroomLessonsOf`、`allTasks`、`parseContent`。

## 标识与命名约定

| 类型/字段 | 含义 | 对应关系 |
|-----------|------|----------|
| `CourseId` / `Course.id` | 课程云课程 UUID，跨系统认课用 | 与路由短名分开 |
| `CourseKey` / `Course.name` | 课程键（路由短名） | 课堂 `ClassroomCourse.slug`、`Cohort.course`、`Example.course`、`ClassroomLesson.course` 都指向它 |
| `ClassroomCourse.id` | 课堂展示课程自身稳定标识 | 当前与 `slug` 同值 |
| `ClassroomCourse.sourceCourseId?` | 课程云 `Course.id` | 投影来源；课堂自主课程可省略 |
| `ClassroomLesson.id` | 课堂展示课时自身稳定标识 | 当前与 `name` 同值 |
| `ClassroomLesson.name` | 课堂展示路由短名 | 页面路径与编排用 |
| `ClassroomLesson.sourceLessonId?` | 课程云 `Lesson.id` | 投影来源；课堂自主编排课时可省略 |
| `CriterionId` | 验收标准实体 ID | `Scene.criteria` / `LessonDetail.criteria` 引用它；学习云 completion 直连 |

`name` / `slug` / `title` 不再混用：`name` 只在课程云 `Course` 上表示课程键，在 `ClassroomCourse` 上表示显示标题；课堂路由短名固定叫 `slug`。

## 课程云模型

字段与仓库根 `tests/schemas/` 的契约体系一一对应。课程与课时的单一事实源是课程清单：`Lesson` 带 `courseId`，课时不在 `Course` 上序列化。

```ts
type Level = '通识' | '学科' | '领域' | '职业'

interface Course {
  id: CourseId          // UUID
  title: string         // 课程名
  name: CourseKey       // 路由短名（课程键）
  level: Level          // 段：通识 / 学科 / 领域 / 职业
  description: string
}

interface Lesson {
  title: string
  id?: string           // 结构化正文（走课程服务）才有；成品课件课时没有
  courseId: CourseId    // 所属课程 UUID
  content: string       // 课件路径，相对课程仓 profile 目录
}

interface Scene {
  id: string
  lessonId: string
  title?: string
  slug: string
  videoUrl?: string     // 视频场景填写；图文场景省略，不用空字符串表示缺失
  body?: string         // 场景正文（Markdown）
  steps?: Step[]
  verifyTip?: string
  fallback?: Fallback
  choices: Choice[]
  sortOrder?: number
  criteria?: CriterionId[] // 验收标准 ID 引用列表
}

interface Criterion {
  id: CriterionId
  lessonId: string
  sceneId?: string      // 空表示课时级验收标准
  title: string
  description: string
}

interface LessonDetail {
  id: string
  courseId: CourseId
  title: string
  description?: string
  sortOrder?: number
  status?: string
  method?: string
  onFail?: string
  criteria?: CriterionId[] // 课时级验收标准 ID 引用列表
}
```

## 课程清单函数

| 函数 | 签名 | 说明 |
|------|------|------|
| `allCourses` | `(list: CourseList) => Course[]` | 全部课程 |
| `lessonsOf` | `(list: CourseList, course: Course) => Lesson[]` | 这门课的课时，按清单顺序 |
| `groupByLevel` | `(list: CourseList) => LevelGroup[]` | 按 `LEVELS` 顺序分组，空段不出现在结果里 |
| `getCourse` | `(list: CourseList, name: string) => Course \| undefined` | 按课程键找课程 |
| `lessonSlug` | `(content: string) => string` | 课时落位：嵌套目录取课时目录名，平铺课件取文件名 |
| `getLesson` | `(lessons: Lesson[], lessonSlugValue: string) => Lesson \| undefined` | 按路由里的课时 slug 找课时 |
| `loadCourseList` | `(url?: string) => Promise<CourseList>` | 取课程清单并校验；默认取同源 `/courses.json` |
| `parseCourseList` | `(data: unknown) => CourseList` | 校验两张表存在；缺表抛「课程清单格式不对」 |

## CourseClient

```ts
interface CourseClientOptions {
  baseUrl?: string // 默认同源空串
}

class CourseClient {
  constructor(options?: CourseClientOptions)
  fetchLesson(lessonId: string): Promise<LessonDetail>
  fetchScenes(lessonId: string): Promise<Scene[]>
  fetchCriteria(lessonId: string): Promise<Criterion[]>
}
```

构造时去掉 `baseUrl` 尾部 `/`；`lessonId` 用 `encodeURIComponent` 编码后拼路径；请求带 `Accept: application/json`。非 2xx 抛 `Error('课程服务返回 <status>')`；网络错误由 `fetch` 原样抛出。

| 方法 | 端点 |
|------|------|
| `fetchLesson` | `GET /lessons/{id}` |
| `fetchScenes` | `GET /lessons/{id}/scenes` |
| `fetchCriteria` | `GET /lessons/{id}/criteria` |

## 学习云模型

班级、报名、学员任务进度与提交归学习云。当前 `Content` 载荷带一份 `cohorts` 与 `taskProgress` 快照（由 qtclass-provider 透传/拆出），但事实源不是课程云或 qtclass 内容源。

```ts
type CohortStatus = 'recruiting' | 'running' | 'closed'

interface Cohort {
  id: string
  course: CourseKey
  name: string
  status: CohortStatus
  start?: string
  quota?: string
  window?: string
  apply?: string
  signup?: { label: string; href: string }
  note?: string
  sections?: { label: string; items: string[] }[]
}

interface Enrollment {
  subject: string
  username: string
  cohortId: string
  createdAt: string
}

type TaskStatus = 'todo' | 'doing' | 'submitted' | 'returned' | 'passed'

interface TaskProgress {
  taskSlug: string
  status: TaskStatus
}

interface TaskSubmission {
  taskSlug: string
  enrollmentId: string
  status: TaskStatus
}

interface LearningSnapshot {
  cohorts: Cohort[]
  taskProgress: TaskProgress[]
}
```

| 函数 | 签名 | 说明 |
|------|------|------|
| `allCohorts` | `(snapshot: LearningSnapshot) => Cohort[]` | 全部班级快照 |
| `cohortsOf` | `(snapshot: LearningSnapshot, courseSlug: string) => Cohort[]` | 某门课程下的班级快照 |
| `cohortById` | `(snapshot: LearningSnapshot, id: string) => Cohort \| undefined` | 按 id 找班级快照 |
| `allTaskProgress` | `(snapshot: LearningSnapshot) => TaskProgress[]` | 全部任务进度快照 |
| `taskProgressOf` | `(snapshot: LearningSnapshot, taskSlug: string) => TaskProgress \| undefined` | 某任务的学员进度快照 |
| `statusLabel` | `(status: TaskStatus) => string` | 任务进度显示名；未知状态原样返回 |

`Enrollment` 是报名记录模型，不属于静态课堂内容载荷，也不随 `/content` 下发；报名接口客户端待学习云接入后提供。

## 课堂展示模型

课堂（qtclass-provider）内容契约是一次 `GET /content` 下发的聚合载荷，版本当前为 `2`。

```ts
interface ClassroomCourse {
  id: string                 // 课堂展示课程自身标识
  sourceCourseId?: CourseId  // 课程云 Course.id
  name: string               // 显示标题（来自课程云 Course.title）
  slug: CourseKey            // 课程键（来自课程云 Course.name）
  track: Level               // 段（对应课程云 Course.level）
  level: Difficulty          // 难度：入门 / 进阶 / 实训（与段位 track 不同）
  audience: string
  summary: string
  modules: string[]          // 模块展示名列表，不是模块 ID
  online: boolean
}

type Difficulty = '入门' | '进阶' | '实训'

interface ClassroomLesson {
  id: string
  sourceLessonId?: string    // 课程云 Lesson.id
  name: string               // 课堂展示路由短名
  course: CourseKey
  title: string
  description: string
  status: 'draft' | 'published'
  kicker?: string
  phase?: string
  lede?: string
  steps: LessonStep[]
  tip?: string
  foot?: string
}

interface Task {
  slug: string
  title: string
  description: string
  detail: TaskDetail          // 不含学员进度 status
}

interface TaskDetail {
  business: string
  status: string              // 任务业务状态（如「待认领」），不是学员进度
  background: string
  content: string[]
  inputs: string[]
  deliverable: string
  acceptance: string[]
  notes: string[]
}

interface Content extends LearningSnapshot {
  version: number             // 当前 2
  courses: ClassroomCourse[]
  cohorts: Cohort[]           // 学习云快照
  examples: Example[]
  lessons: ClassroomLesson[]
  tasks: Task[]
  taskProgress: TaskProgress[] // 学习云快照
}
```

| 函数 | 签名 | 说明 |
|------|------|------|
| `allClassroomCourses` | `(content: Content) => ClassroomCourse[]` | 全部课堂课程 |
| `classroomCourseBySlug` | `(content: Content, slug: string) => ClassroomCourse \| undefined` | 按课程键找课堂课程 |
| `examplesOf` | `(content: Content, course: string) => Example[]` | 某门课程的示例 |
| `allClassroomLessons` | `(content: Content) => ClassroomLesson[]` | 全部课时，按 `name` 排序 |
| `classroomLessonByName` | `(content: Content, name: string) => ClassroomLesson \| undefined` | 按课时名找课堂课时 |
| `publishedClassroomLessonsOf` | `(content: Content, courseSlug: string) => ClassroomLesson[]` | 某门课程下已发布的课时 |
| `allTasks` | `(content: Content) => Task[]` | 全部任务定义（不含学员进度） |
| `parseContent` | `(body: unknown) => Content` | 逐字段校验并返回载荷，失败抛 `ContentError(kind='parse')` |

## parseContent 校验深度

`parseContent` 实际校验：

1. 顶层是否为对象、`version` 是否存在且等于 `SUPPORTED_CONTENT_VERSION`（当前 `2`）；
2. `courses` / `cohorts` / `examples` / `lessons` / `tasks` / `taskProgress` 六类集合是否存在且为数组；
3. 每一类元素的必填字段存在性与类型；
4. 枚举取值：`Course.level`、`ClassroomCourse.track`、`ClassroomCourse.level`、`Cohort.status`、`ClassroomLesson.status`、任务进度状态；
5. 嵌套结构：`Cohort.signup/sections`、`ClassroomLesson.steps[].blocks[]`（五类块及各自字段）、`Task.detail` 各章节数组。

未知额外字段忽略；不做业务长度、URL 格式、引用存在性等跨字段校验。

## ClassroomClient 与 ContentError

```ts
interface ClassroomClientOptions {
  baseUrl?: string // 默认同源空串
}

class ClassroomClient {
  constructor(options?: ClassroomClientOptions)
  fetchContent(): Promise<Content>
}

type ContentErrorKind = 'http' | 'network' | 'parse'

class ContentError extends Error {
  constructor(message: string, status?: number, kind?: ContentErrorKind)
  readonly status?: number
  readonly kind: ContentErrorKind
}
```

`fetchContent` 发 `GET /content`，构造时去掉 `baseUrl` 尾部 `/`。失败语义：

| 情形 | 抛出 | `kind` |
|------|------|--------|
| `fetch` 网络失败 | `ContentError(原始错误消息)` | `network` |
| 非 2xx 响应 | `ContentError('内容加载失败', status)` | `http` |
| 响应不是合法 JSON | `ContentError('内容载荷不是合法 JSON')` | `parse` |
| 版本不认识 / 缺集合 / 元素不合契约 | `ContentError('<具体路径与原因>')` | `parse` |

## 失败语义与空值约定

- `CourseClient` 的 HTTP 失败抛 `Error('课程服务返回 <status>')`；网络失败原样抛出。
- 可选字段缺失用 `undefined`（JSON 中省略），不用空字符串代替业务上的“没有”；`Scene.videoUrl` 即为可选示例。
- 版本不兼容立即拒绝渲染；不猜字段、不返回空数组糊弄页面。
- 网关 502/503/504 仍按 `ContentError.status` 由调用方判断冷启动唤醒。

## 版本与发布

npm 版本不带 `v` 前缀；发布 tag 为 `typescript/vX.Y.Z`。版本节奏：从 `0.1.0-alpha.1` 起进入 qtcloud-course，问题按 alpha 递增；完成后升 `0.1.0-beta.1` 进入 qtclass 实施；通过后发 `0.1.0-rc.1`；正式版前审查修订为 `0.1.0-rc.2`；本参考文档确认后再发正式版。

当前 `0.1.0-rc.2`，本文件待确认后随正式版定稿。
