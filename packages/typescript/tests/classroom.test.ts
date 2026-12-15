import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  ClassroomClient,
  ContentError,
  SUPPORTED_CONTENT_VERSION,
  allClassroomCourses,
  allClassroomLessons,
  allCohorts,
  allTaskProgress,
  allTasks,
  classroomCourseBySlug,
  classroomLessonByName,
  cohortById,
  cohortsOf,
  examplesOf,
  parseContent,
  publishedClassroomLessonsOf,
  statusLabel,
  taskProgressOf,
  type Content,
} from '../src/index'

const content: Content = {
  version: SUPPORTED_CONTENT_VERSION,
  courses: [
    {
      id: 'demo-create',
      sourceCourseId: '6f1c1a2e-0000-4000-8000-000000000001',
      name: '示例创意',
      slug: 'demo-create',
      track: '通识',
      level: '入门',
      audience: '示例学员',
      summary: '示例摘要',
      modules: ['模块一'],
      online: true,
    },
  ],
  cohorts: [
    {
      id: 'demo-1',
      course: 'demo-create',
      name: '首期',
      status: 'recruiting',
    },
  ],
  examples: [
    { course: 'demo-create', title: '示例', action: '试玩', url: 'https://example.test', note: '说明' },
  ],
  lessons: [
    {
      id: 'lesson-2',
      sourceLessonId: 'cloud-lesson-2',
      name: 'lesson-2',
      course: 'demo-create',
      title: '第二课',
      description: '描述',
      status: 'published',
      steps: [],
    },
    {
      id: 'lesson-1',
      sourceLessonId: 'cloud-lesson-1',
      name: 'lesson-1',
      course: 'demo-create',
      title: '第一课',
      description: '描述',
      status: 'draft',
      steps: [],
    },
  ],
  tasks: [
    {
      slug: 'task-1',
      title: '任务一',
      description: '摘要',
      detail: {
        business: '业务',
        status: '待认领',
        background: '背景',
        content: [],
        inputs: [],
        deliverable: '交付物',
        acceptance: [],
        notes: [],
      },
    },
  ],
  taskProgress: [{ taskSlug: 'task-1', status: 'doing' }],
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('课堂内容模型', () => {
  it('按课程、班级、课时、任务与进度取数', () => {
    expect(allClassroomCourses(content).map((item) => item.slug)).toEqual(['demo-create'])
    expect(classroomCourseBySlug(content, 'demo-create')?.sourceCourseId).toBe(
      '6f1c1a2e-0000-4000-8000-000000000001',
    )
    expect(classroomCourseBySlug(content, 'missing')).toBeUndefined()

    expect(allCohorts(content)).toHaveLength(1)
    expect(cohortsOf(content, 'demo-create')).toHaveLength(1)
    expect(cohortById(content, 'demo-1')?.name).toBe('首期')

    expect(examplesOf(content, 'demo-create')).toHaveLength(1)

    expect(allClassroomLessons(content).map((item) => item.name)).toEqual(['lesson-1', 'lesson-2'])
    expect(classroomLessonByName(content, 'lesson-2')?.sourceLessonId).toBe('cloud-lesson-2')
    expect(publishedClassroomLessonsOf(content, 'demo-create').map((item) => item.name)).toEqual([
      'lesson-2',
    ])

    expect(allTasks(content)).toHaveLength(1)
    expect('status' in allTasks(content)[0]).toBe(false)
    expect(allTaskProgress(content)).toHaveLength(1)
    expect(taskProgressOf(content, 'task-1')?.status).toBe('doing')
    expect(statusLabel('doing')).toBe('进行')
  })
})

describe('课堂内容校验与客户端', () => {
  it('解析并校验版本与集合', () => {
    expect(parseContent(content)).toEqual(content)
    expect(() => parseContent(null)).toThrow(ContentError)
    expect(() => parseContent({})).toThrow('内容载荷缺 version')
    expect(() => parseContent({ ...content, version: 99 })).toThrow(/内容版本 99 与本端不兼容/)
    expect(() => parseContent({ ...content, tasks: undefined })).toThrow('内容载荷缺 tasks')
    expect(() => parseContent({ ...content, taskProgress: undefined })).toThrow(
      '内容载荷缺 taskProgress',
    )
  })

  it('逐字段校验元素结构、枚举与嵌套块', () => {
    expect(() =>
      parseContent({
        ...content,
        courses: [{ ...content.courses[0], track: '未知段' }],
      }),
    ).toThrow(/courses\[0\]\.track 取值不支持/)
    expect(() =>
      parseContent({
        ...content,
        lessons: [{ ...content.lessons[0], status: 'archived' }],
      }),
    ).toThrow(/lessons\[0\]\.status 取值不支持/)
    expect(() =>
      parseContent({
        ...content,
        lessons: [
          {
            ...content.lessons[0],
            steps: [{ num: 1, title: '第一步', do: '做', blocks: [{ kind: 'future' }] }],
          },
        ],
      }),
    ).toThrow(/kind 不支持/)
    expect(() =>
      parseContent({
        ...content,
        tasks: [{ ...content.tasks[0], detail: { ...content.tasks[0].detail, acceptance: 'x' } }],
      }),
    ).toThrow(/tasks\[0\]\.detail\.acceptance 应为数组/)
    expect(() =>
      parseContent({ ...content, taskProgress: [{ taskSlug: 'task-1', status: 'unknown' }] }),
    ).toThrow(/taskProgress\[0\]\.status 取值不支持/)
  })

  it('fetchContent 取 /content，区分网络错误与 HTTP 错误', async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(content) } as Response),
    )
    vi.stubGlobal('fetch', fetchMock)
    const client = new ClassroomClient({ baseUrl: 'https://example.test/' })
    await expect(client.fetchContent()).resolves.toEqual(content)
    expect(fetchMock).toHaveBeenCalledWith(
      'https://example.test/content',
      expect.objectContaining({ headers: { Accept: 'application/json' } }),
    )

    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, status: 504 } as Response)),
    )
    await expect(client.fetchContent()).rejects.toMatchObject({
      message: '内容加载失败',
      status: 504,
      kind: 'http',
    })

    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('网络不通'))),
    )
    await expect(client.fetchContent()).rejects.toMatchObject({
      message: '网络不通',
      kind: 'network',
    })

    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: true, status: 200, json: () => Promise.reject(new Error('bad')) } as unknown as Response)),
    )
    await expect(client.fetchContent()).rejects.toMatchObject({
      message: '内容载荷不是合法 JSON',
      kind: 'parse',
    })
  })
})
