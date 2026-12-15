// 课程领域模型：字段与仓库根 tests/schemas 的契约一一对应。
// 课程与课时的单一事实源是课程清单（Lesson 带 courseId，Course 按外键取）；
// 场景与验收标准仍取课程服务（qtcloud-course）。

/** 课程 ID（UUID），跨系统认课用，与路由短名分开 */
export type CourseId = string

/** 课程键：课程云的路由短名（Course.name），qtclass 的 course/slug 也指向它 */
export type CourseKey = string

/** 课时 ID：课程云 Lesson.id，结构化正文的课时才有 */
export type LessonId = string

/** 验收标准 ID：Criterion 实体自身 ID，学习云 completion.criterion_id 直连 */
export type CriterionId = string

/** 课程所属的段，先后关系：通识 → 学科 → 领域 → 职业 */
export type Level = '通识' | '学科' | '领域' | '职业'

/** 四段的先后顺序：清单里只写每门课属于哪一段，页面按这个顺序铺开 */
export const LEVELS: readonly Level[] = ['通识', '学科', '领域', '职业']

/** 课程：课程清单 courses 表的一项 */
export interface Course {
  /** 课程 ID（UUID） */
  id: CourseId
  /** 课程名，卡片标题与课程页页眉用 */
  title: string
  /** 路由用的英文短名（课程键），与课程名解耦 */
  name: CourseKey
  /** 这一段课在哪个段：通识 / 学科 / 领域 / 职业 */
  level: Level
  /** 课程介绍 */
  description: string
}

/** 课时：课程清单 lessons 表的一项，按 courseId 归到课程上 */
export interface Lesson {
  /** 课时标题，课程页列表与课时页页眉用 */
  title: string
  /** 课程服务里的课时 ID；只有结构化正文的课时才有，成品课件课时没有 */
  id?: LessonId
  /** 所属课程的 ID（库里的外键） */
  courseId: CourseId
  /** 课件路径，相对课程仓的 profile 目录 */
  content: string
}

/** 一段课：段名与段里的课程，页面按 LEVELS 的顺序铺开 */
export interface LevelGroup {
  level: Level
  courses: Course[]
}

/** 课程清单：课程与课时两张表，课时按 courseId 认亲 */
export interface CourseList {
  courses: Course[]
  lessons: Lesson[]
}

/** 场景做不下去时的救援方案：什么情况、怎么救 */
export interface Fallback {
  /** 卡住的情形（人类可读） */
  title: string
  /** 处置办法（怎么救回来） */
  description: string
}

/** 场景内的操作步骤 */
export interface Step {
  order: number
  content: string
}

/** 场景内的分支选项，用户选择后跳转到目标场景 */
export interface Choice {
  label: string
  targetSceneId: string
}

/** 课程服务返回的课时详情实体：与清单里的 Lesson 是两回事，带正文配置与验收配置 */
export interface LessonDetail {
  id: LessonId
  /** 所属课程 ID（课程云 Course.id） */
  courseId: CourseId
  title: string
  description?: string
  sortOrder?: number
  status?: string
  /** 课时验收的判定方式 */
  method?: string
  /** 课时验收未通过时的处置 */
  onFail?: string
  /** 课时级验收标准 ID 列表；验收标准实体以 Criterion 为单一事实源 */
  criteria?: CriterionId[]
}

/** 场景：课时里的一段内容，互动课时的基本单元 */
export interface Scene {
  id: string
  /** 所属课时 */
  lessonId: LessonId
  /** 场景标题 */
  title?: string
  slug: string
  /** 本段视频地址；图文场景不填，不用空字符串表示缺失 */
  videoUrl?: string
  /** 场景正文（Markdown；视频场景留空） */
  body?: string
  /** 操作步骤列表 */
  steps?: Step[]
  /** 验证方式 */
  verifyTip?: string
  /** 做不下去时的救援方案 */
  fallback?: Fallback
  /** 分支选项（空数组表示终结） */
  choices: Choice[]
  /** 排序序号（场景顺序） */
  sortOrder?: number
  /** 引用本场景完成的验收标准 ID 列表；Criterion 为唯一事实源 */
  criteria?: CriterionId[]
}

/** 验收标准：课程研发阶段定义，跨领域对接的原子单元 */
export interface Criterion {
  id: CriterionId
  /** 所属课时 */
  lessonId: LessonId
  /** 所属场景（场景级验收标准；空表示课时级） */
  sceneId?: string
  /** 标准名称（人类可读，用于展示与检索） */
  title: string
  /** 判定规则（什么算做对） */
  description: string
}
