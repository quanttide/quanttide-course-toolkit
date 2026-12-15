import { afterEach, describe, expect, it, vi } from 'vitest'
import { CourseClient } from '../src/index'

const jsonResponse = (data: unknown) =>
  ({ ok: true, status: 200, json: () => Promise.resolve(data) }) as Response

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('CourseClient', () => {
  it('按课时 ID 取详情、场景与验收标准，路径做编码、基址去尾斜杠', async () => {
    const fetchMock = vi.fn((url: string) => {
      if (url.endsWith('/lessons/lesson%201%2F2')) {
        return Promise.resolve(jsonResponse({ id: 'lesson 1/2', courseId: 'demo', title: '第一课' }))
      }
      if (url.endsWith('/lessons/lesson%201%2F2/scenes')) {
        return Promise.resolve(jsonResponse([]))
      }
      if (url.endsWith('/lessons/lesson%201%2F2/criteria')) {
        return Promise.resolve(jsonResponse([]))
      }
      return Promise.reject(new Error(`unexpected ${url}`))
    })
    vi.stubGlobal('fetch', fetchMock)

    const client = new CourseClient({ baseUrl: 'https://example.test/qtcourse/' })
    const lesson = await client.fetchLesson('lesson 1/2')
    await client.fetchScenes('lesson 1/2')
    await client.fetchCriteria('lesson 1/2')

    expect(lesson.title).toBe('第一课')
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      'https://example.test/qtcourse/lessons/lesson%201%2F2',
      'https://example.test/qtcourse/lessons/lesson%201%2F2/scenes',
      'https://example.test/qtcourse/lessons/lesson%201%2F2/criteria',
    ])
  })

  it('非 2xx 抛带状态码的错误', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, status: 404 } as Response)),
    )
    const client = new CourseClient()
    await expect(client.fetchLesson('missing')).rejects.toThrow('课程服务返回 404')
  })

  it('网络错误原样抛出', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('网络不通'))),
    )
    const client = new CourseClient()
    await expect(client.fetchLesson('lesson-1')).rejects.toThrow('网络不通')
  })
})
