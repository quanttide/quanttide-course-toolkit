// 课程清单的纯函数取法：不依赖框架，也不碰网络。
import { LEVELS, type Course, type CourseList, type Lesson, type LevelGroup } from './models.js'

/** 全部课程 */
export function allCourses(list: CourseList): Course[] {
  return list.courses
}

/** 这门课的课时，按清单里的顺序 */
export function lessonsOf(list: CourseList, course: Course): Lesson[] {
  return list.lessons.filter((lesson) => lesson.courseId === course.id)
}

/** 按段的先后分组；空段不出现在页面上 */
export function groupByLevel(list: CourseList): LevelGroup[] {
  return LEVELS.map((level) => ({
    level,
    courses: list.courses.filter((course) => course.level === level),
  })).filter((group) => group.courses.length > 0)
}

/** 按路由短名找课程；找不到返回 undefined */
export function getCourse(list: CourseList, name: string): Course | undefined {
  return allCourses(list).find((course) => course.name === name)
}

/**
 * 课时落位：content 是 profile 仓里的相对路径，站内按 courses/<目录>/lessons/<课时> 落位。
 * 嵌套课时（如 vibe-coding/phase1-intro/lesson1-hello-world/x.html）取课时目录名，
 * 平铺课件（如 vibe-working/hello-world.html）取文件名。
 */
export function lessonSlug(content: string): string {
  const parts = content.split('/')
  return parts.length > 2 ? parts[parts.length - 2] : parts[parts.length - 1].replace(/\.html$/, '')
}

/** 按路由里的课时 slug 找课时；找不到返回 undefined */
export function getLesson(lessons: Lesson[], lessonSlugValue: string): Lesson | undefined {
  return lessons.find((item) => lessonSlug(item.content) === lessonSlugValue)
}

/** 取课程清单并校验形状；默认取同源 `/courses.json`，取不到就抛给页面提示，不回退到代码里的副本 */
export async function loadCourseList(url = '/courses.json'): Promise<CourseList> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`)
  }
  return parseCourseList(await res.json())
}

/** 解析课程清单：取不到两张表就抛错，不猜字段 */
export function parseCourseList(data: unknown): CourseList {
  if (typeof data !== 'object' || data === null) {
    throw new Error('课程清单格式不对')
  }
  const list = data as Partial<CourseList>
  if (!Array.isArray(list.courses) || !Array.isArray(list.lessons)) {
    throw new Error('课程清单格式不对')
  }
  return { courses: list.courses, lessons: list.lessons }
}
