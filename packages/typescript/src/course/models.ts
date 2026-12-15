// 课程领域模型：字段与仓库根 tests/schemas 的契约一一对应。
// 课程与课时的单一事实源是课程清单（Lesson 带 courseId，Course 按外键取）；
// 场景与验收标准仍取课程服务（qtcloud-course）。
import type { Lesson } from '../lesson/models.js'

/** 课程 ID（UUID），跨系统认课用，与路由短名分开 */
export type CourseId = string

/** 课程键：课程云的路由短名（Course.name），qtclass 的 course/slug 也指向它 */
export type CourseKey = string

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
