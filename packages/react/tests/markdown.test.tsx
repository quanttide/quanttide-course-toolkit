import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Markdown } from '../src/index'

afterEach(cleanup)

describe('Markdown', () => {
  it('渲染标题、段落、列表与行内标记', () => {
    const text = [
      '## 做什么',
      '',
      '先打开 **编辑器**，输入 `命令`。',
      '',
      '- 第一项',
      '- 第二项',
    ].join('\n')

    render(<Markdown text={text} />)

    expect(screen.getByRole('heading', { level: 4, name: '做什么' })).toBeTruthy()
    expect(screen.getByText('编辑器').tagName).toBe('STRONG')
    expect(screen.getByText('命令').tagName).toBe('CODE')
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('有序列表与未覆盖语法按普通文本保留', () => {
    render(<Markdown text={'1. 第一步\n2. 第二步\n\n> 引用'} />)
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      '第一步',
      '第二步',
    ])
    expect(screen.getByText('> 引用')).toBeTruthy()
  })
})
