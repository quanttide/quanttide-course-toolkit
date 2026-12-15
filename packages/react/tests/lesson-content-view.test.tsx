import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { Criterion, LessonContent, Scene } from 'quanttide-course'
import { LessonContentView } from '../src/index'

afterEach(cleanup)

const lesson: LessonContent = {
  id: 'lesson-1',
  courseId: 'course-1',
  title: '第一课',
  description: '走通一条从文字到作品的产线。',
  method: 'real-world',
  onFail: '按各场景救援后重做',
}

const scenes: Scene[] = [
  {
    id: 'scene-1',
    lessonId: 'lesson-1',
    title: '第一步',
    slug: 'step-1',
    body: '## 做什么\n\n把文字**视觉化**。\n\n| 项目 | 说明 |\n| --- | --- |\n| 一 | 二 |',
    sortOrder: 1,
    fallback: { title: '片段太长', description: '先截取一个片段' },
    criteria: ['cri-scene'],
    choices: [],
  },
  {
    id: 'scene-2',
    lessonId: 'lesson-1',
    title: '第二步',
    slug: 'step-2',
    body: '一个镜头一屏。',
    sortOrder: 2,
    choices: [],
  },
]

const criteria: Criterion[] = [
  { id: 'cri-scene', lessonId: 'lesson-1', sceneId: 'scene-1', title: '场景验收', description: '' },
  { id: 'cri-lesson', lessonId: 'lesson-1', title: '交出草稿', description: '' },
]

describe('LessonContentView', () => {
  it('首屏只显示第一个场景，并给出进度与步进按钮', () => {
    render(<LessonContentView lesson={lesson} scenes={scenes} criteria={criteria} />)

    expect(screen.getByRole('heading', { level: 1, name: '第一课' })).toBeTruthy()
    expect(screen.getByText('第一步')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: '做什么' })).toBeTruthy()
    expect(screen.getByText('视觉化').tagName).toBe('STRONG')
    expect(screen.getByRole('table')).toBeTruthy()
    expect(screen.getByText('场景验收')).toBeTruthy()
    expect(screen.getByText('卡住了 · 片段太长')).toBeTruthy()
    expect(screen.getByText('第 1 / 2 步')).toBeTruthy()
    expect(screen.queryByText('第二步')).toBeNull()
  })

  it('切换课时时回到第一步，不沿用上一课的步骤状态', () => {
    const { rerender } = render(<LessonContentView lesson={lesson} scenes={scenes} criteria={criteria} />)

    fireEvent.click(screen.getByRole('button', { name: /做完这一步，下一步/ }))
    expect(screen.getByText('第二步')).toBeTruthy()

    const nextLesson: LessonContent = { ...lesson, id: 'lesson-2', title: '第二课' }
    const nextScenes: Scene[] = [
      { ...scenes[0], id: 'scene-3', lessonId: 'lesson-2', title: '新一课第一步', slug: 'step-1', sortOrder: 1 },
    ]
    const nextCriteria: Criterion[] = [
      { id: 'cri-lesson-2', lessonId: 'lesson-2', title: '新一课验收', description: '' },
    ]

    rerender(<LessonContentView lesson={nextLesson} scenes={nextScenes} criteria={nextCriteria} />)

    expect(screen.getByRole('heading', { level: 1, name: '第二课' })).toBeTruthy()
    expect(screen.getByText('新一课第一步')).toBeTruthy()
    expect(screen.getByText('第 1 / 1 步')).toBeTruthy()
  })

  it('走完场景进入验收，并能回退和重看', () => {
    render(<LessonContentView lesson={lesson} scenes={scenes} criteria={criteria} />)

    fireEvent.click(screen.getByRole('button', { name: /做完这一步，下一步/ }))
    expect(screen.getByText('第二步')).toBeTruthy()
    expect(screen.getByText('第 2 / 2 步')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /做完这一步，看验收/ }))
    expect(screen.getByText('这一课怎么算做完')).toBeTruthy()
    expect(screen.getByText('交出草稿')).toBeTruthy()
    expect(screen.getByText('判定方式：real-world')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /上一步/ }))
    expect(screen.getByText('第二步')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /做完这一步，看验收/ }))
    fireEvent.click(screen.getByRole('button', { name: '从头再看一遍' }))
    expect(screen.getByText('第一步')).toBeTruthy()
  })
})
