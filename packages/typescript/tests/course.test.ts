import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  LEVELS,
  allCourses,
  getCourse,
  getLesson,
  groupByLevel,
  lessonSlug,
  lessonsOf,
  loadCourseList,
  parseCourseList,
  type Course,
  type CourseList,
  type Criterion,
  type Lesson,
  type Scene,
} from '../src/index'

function fixture(name: string): unknown {
  const path = fileURLToPath(new URL(`../../../tests/fixtures/${name}`, import.meta.url))
  return JSON.parse(readFileSync(path, 'utf8'))
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('契约模型', () => {
  it('Course / Lesson / Scene / Criterion 与共享标本字段一致', () => {
    const course = fixture('course.json') as Course
    const lesson = fixture('lesson.json') as Lesson
    const scene = fixture('scene.json') as Scene
    const criterion = fixture('criterion.json') as Criterion

    expect(course).toMatchObject({
      id: expect.any(String),
      title: expect.any(String),
      name: expect.any(String),
      level: expect.any(String),
      description: expect.any(String),
    })
    expect(course.level).toMatch(/^(通识|学科|领域|职业)$/)
    expect(lesson.courseId).toBe(course.id)
    expect(lesson.content).toEqual(expect.any(String))
    expect(scene.lessonId).toBe(lesson.id)
    expect(Array.isArray(scene.choices)).toBe(true)
    expect(criterion.lessonId).toBe(lesson.id)
  })
})

const list: CourseList = {
  courses: [
    { id: 'c1', title: '生产实习', name: 'prod', level: '职业', description: '真实课题' },
    { id: 'c2', title: '大数据导论', name: 'big-data', level: '学科', description: '基础概念' },
  ],
  lessons: [
    { title: '创立故事', id: 'l1', courseId: 'c1', content: 'prod/lesson1-story/index.html' },
    { title: '立项', courseId: 'c1', content: 'prod/lesson2-kickoff/index.html' },
    { title: '阅读课时', id: 'l3', courseId: 'c2', content: 'big-data/lesson1.html' },
  ],
}

describe('课程清单', () => {
  it('四段顺序固定', () => {
    expect(LEVELS).toEqual(['通识', '学科', '领域', '职业'])
  })

  it('课时按 courseId 归到课程上', () => {
    const course = getCourse(list, 'prod')!
    expect(allCourses(list)).toHaveLength(2)
    expect(lessonsOf(list, course).map((item) => item.title)).toEqual(['创立故事', '立项'])
  })

  it('按段分组并跳过空段', () => {
    const groups = groupByLevel(list)
    expect(groups.map((group) => group.level)).toEqual(['学科', '职业'])
    expect(groups[0].courses.map((course) => course.name)).toEqual(['big-data'])
  })

  it('课时 slug 兼容嵌套目录与平铺课件', () => {
    expect(lessonSlug('prod/lesson1-story/index.html')).toBe('lesson1-story')
    expect(lessonSlug('big-data/lesson1.html')).toBe('lesson1')
    expect(getLesson(list.lessons, 'lesson2-kickoff')?.title).toBe('立项')
    expect(getLesson(list.lessons, 'missing')).toBeUndefined()
  })

  it('清单缺表时直接抛错', () => {
    expect(() => parseCourseList({ courses: [] })).toThrow('课程清单格式不对')
    expect(parseCourseList(list)).toEqual(list)
  })

  it('loadCourseList 取 /courses.json 并校验', async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(list) } as Response),
    )
    vi.stubGlobal('fetch', fetchMock)

    await expect(loadCourseList()).resolves.toEqual(list)
    expect(fetchMock).toHaveBeenCalledWith('/courses.json')
  })

  it('loadCourseList 取不到时抛 HTTP 状态', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, status: 404 } as Response)),
    )
    await expect(loadCourseList()).rejects.toThrow('HTTP 404')
  })
})
