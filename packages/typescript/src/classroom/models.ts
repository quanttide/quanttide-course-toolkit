// 课堂（qtclass-provider）内容契约与展示投影。
// 内容归属：
// - 课程/课时实体来自课程云（sourceCourseId / sourceLessonId 指向课程云 ID）；
// - 班级、报名、任务进度与提交归学习云（见 ../learning/models.ts），
//   当前 /content 载荷带一份快照（cohorts / taskProgress）；
// - 课堂展示编排、示例、任务定义由 qtclass-provider 管理。
import type { CourseId, CourseKey, Level } from '../course/models.js'
import type { LearningSnapshot } from '../learning/models.js'

/** 示例：课堂侧数据，课程主页的官方版参照 */
export interface Example {
  /** 所属课程键（课程云 Course.name / 课堂课程 slug） */
  course: CourseKey
  /** 展示名 */
  title: string
  /** 动作词 */
  action: string
  url: string
  /** 一句话说明它为什么是参照 */
  note: string
}

/** 课程难度：入门 / 进阶 / 实训（与段位 Level 是两套字段） */
export type Difficulty = '入门' | '进阶' | '实训'

/**
 * 课堂 Lite 的课程卡片模型（qtclass-provider 下发的 courses）。
 * 它是课程云 Course + course-meta 展示侧车的投影：
 * - slug 对应课程云 Course.name（课程键）；
 * - sourceCourseId 指向课程云 Course.id（UUID）；
 * - name 是展示名（来自课程云 Course.title）；
 * - track 对应课程云 Course.level（段），level 是课堂难度。
 */
export interface ClassroomCourse {
  /** 课堂展示课程自身的稳定标识（当前与 slug 同值） */
  id: string
  /** 课程云 Course.id；课堂自主课程可省略 */
  sourceCourseId?: CourseId
  /** 显示名（课程云 Course.title） */
  name: string
  /** 路由短名（课程键，对应课程云 Course.name） */
  slug: CourseKey
  /** 段：通识 / 学科 / 领域 / 职业（对应课程云 Course.level） */
  track: Level
  /** 难度：入门 / 进阶 / 实训（与段位 track 不同） */
  level: Difficulty
  audience: string
  summary: string
  /** 模块展示名列表（不是模块 ID） */
  modules: string[]
  online: boolean
}

export type LessonStatus = 'draft' | 'published'

/** 一步 = 一个动作 + 若干展示块。块类型按内容实际形态收口，新增形态才加类型 */
export type LessonBlock =
  /** 「做完你会看到」：学员的预期结果，lines 逐行渲染 */
  | { kind: 'note'; label: string; lines: string[] }
  /** 一键复制：学员原样粘贴的指令，不手打 */
  | { kind: 'copy'; label: string; text: string }
  /** 过程回显：等它跑完时屏幕上滚过的行，tone 区分进行中与完成 */
  | { kind: 'code'; label?: string; lines: { tone?: 'run' | 'ok'; text: string }[] }
  /** 产出链接：跑完拿到的地址，tip 写清容易漏的那截 */
  | { kind: 'link'; label: string; url: string; tip?: string }
  /** 对照图：学员比对自己屏幕用的截图，tip 写清看到什么算对 */
  | { kind: 'image'; label: string; src: string; alt: string; tip?: string }

export interface LessonStep {
  /** 步骤序号，页面按序渲染 */
  num: number
  title: string
  /** 学员要做的动作 */
  do: string
  blocks: LessonBlock[]
}

/**
 * 课堂 Lite 的课时展示模型（qtclass-provider 下发的 lessons）。
 * 目前由课程云 Lesson + lesson-display 侧车投影生成：
 * - id 是课堂展示课时自身的稳定标识；
 * - sourceLessonId 指向课程云 Lesson.id；
 * - name 是课堂展示路由短名；
 * - course 是课程键（课程云 Course.name）。
 */
export interface ClassroomLesson {
  /** 课堂展示课时自身的稳定标识 */
  id: string
  /** 课程云 Lesson.id；课堂自主编排的课时可省略 */
  sourceLessonId?: string
  /** 课时展示路由短名，符合 slug 标准 */
  name: string
  /** 所属课程键（课程云 Course.name / 课堂课程 slug） */
  course: CourseKey
  title: string
  description: string
  status: LessonStatus
  /** 页眉小标签，如「AI编程 · 第 1 课」 */
  kicker?: string
  /** 所属阶段，如「阶段 1 · 把小说变成漫画」 */
  phase?: string
  /** 页眉下的一句引导 */
  lede?: string
  steps: LessonStep[]
  /** 课末提示 */
  tip?: string
  /** 页脚一句话 */
  foot?: string
}

export interface TaskDetail {
  business: string
  /** 任务业务状态（如「待认领」），不是学员进度 TaskStatus */
  status: string
  background: string
  content: string[]
  inputs: string[]
  deliverable: string
  acceptance: string[]
  notes: string[]
}

/** 任务定义：课堂侧教学内容，不含学员进度 */
export interface Task {
  slug: string
  title: string
  /** 列表页一行摘要 */
  description: string
  /** 详情页结构化内容 */
  detail: TaskDetail
}

/** 课堂内容载荷：provider 一次下发全量，带版本号；含学习云快照切片 */
export interface Content extends LearningSnapshot {
  version: number
  courses: ClassroomCourse[]
  examples: Example[]
  lessons: ClassroomLesson[]
  tasks: Task[]
}

/** 本端能渲染的内容契约版本；服务端版本不认识时不猜字段，页面给提示 */
export const SUPPORTED_CONTENT_VERSION = 2

export type ContentErrorKind = 'http' | 'network' | 'parse'

/** 内容异常：区分 HTTP 错误、网络错误与载荷解析/校验错误 */
export class ContentError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly kind: ContentErrorKind = 'http',
  ) {
    super(message)
  }
}

/** 全部课堂课程 */
export function allClassroomCourses(content: Content): ClassroomCourse[] {
  return content.courses
}

/** 按路由短名找课堂课程；找不到返回 undefined */
export function classroomCourseBySlug(
  content: Content,
  slug: string,
): ClassroomCourse | undefined {
  return content.courses.find((item) => item.slug === slug)
}


/** 某门课程的示例，按记录先后 */
export function examplesOf(content: Content, course: string): Example[] {
  return content.examples.filter((example) => example.course === course)
}

/** 全部课堂课时，按 name 排序（顺序靠课时名前缀） */
export function allClassroomLessons(content: Content): ClassroomLesson[] {
  return content.lessons.slice().sort((a, b) => a.name.localeCompare(b.name))
}

/** 按课时名找课堂课时；找不到返回 undefined */
export function classroomLessonByName(
  content: Content,
  name: string,
): ClassroomLesson | undefined {
  return allClassroomLessons(content).find((item) => item.name === name)
}

/** 某门课程下已发布的课堂课时；draft 不对外 */
export function publishedClassroomLessonsOf(
  content: Content,
  courseSlug: string,
): ClassroomLesson[] {
  return allClassroomLessons(content).filter(
    (item) => item.course === courseSlug && item.status === 'published',
  )
}

/** 全部课堂任务（只含任务定义，不含学员进度） */
export function allTasks(content: Content): Task[] {
  return content.tasks
}


