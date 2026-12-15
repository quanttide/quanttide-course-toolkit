// 课时内容展示：按课程云的课时内容（LessonContent / Scene / Criterion）渲染分步正文与验收。
// 一次只出现一个场景，走完最后一步进入课时验收；样式由使用方提供的类名承载。
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Criterion, LessonContent, Scene } from 'quanttide-course'

export interface LessonContentViewProps {
  lesson: LessonContent
  scenes: Scene[]
  criteria: Criterion[]
}

export function LessonContentView(props: LessonContentViewProps) {
  // 课时切换时重挂内部组件，避免沿用上一课的步骤状态
  return <LessonContentViewBody key={props.lesson.id} {...props} />
}

function LessonContentViewBody({ lesson, scenes, criteria }: LessonContentViewProps) {
  const [step, setStep] = useState(0)

  const criteriaById = new Map(criteria.map((item) => [item.id, item]))
  const lessonCriteria = criteria.filter((item) => !item.sceneId)

  // step 走完所有场景后进入收尾屏（第 scenes.length + 1 屏）
  const total = scenes.length
  const scene = step < total ? scenes[step] : undefined
  const finished = step >= total

  const sceneCriteria = (scene?.criteria ?? [])
    .map((id) => criteriaById.get(id))
    .filter((item): item is Criterion => item !== undefined)

  return (
    <article className="contentLesson">
      <header className="detailHead">
        <h1>{lesson.title}</h1>
        {lesson.description ? <p className="summary">{lesson.description}</p> : null}
        <div className="progress" aria-label={`第 ${Math.min(step + 1, total)} 步，共 ${total} 步`}>
          <div className="bar">
            {scenes.map((item, i) => (
              <span key={item.id} className={i <= step ? 'dot on' : 'dot'} />
            ))}
          </div>
          <span className="count">
            {finished ? '收尾' : `第 ${step + 1} / ${total} 步`}
          </span>
        </div>
      </header>

      {scene ? (
        <section className="scene">
          <h2>
            <span className="no">第 {scene.sortOrder ?? step + 1} 步</span>
            {scene.title}
          </h2>
          {scene.videoUrl ? (
            <video className="sceneVideo" src={scene.videoUrl} controls preload="metadata" />
          ) : null}
          {scene.body ? (
            <div className="body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{scene.body}</ReactMarkdown>
            </div>
          ) : null}
          {scene.steps && scene.steps.length > 0 ? (
            <ol className="steps">
              {scene.steps.map((one) => (
                <li key={one.order}>{one.content}</li>
              ))}
            </ol>
          ) : null}
          {scene.verifyTip ? <p className="verify">做完怎么确认：{scene.verifyTip}</p> : null}
          {scene.fallback ? (
            <aside className="fallback">
              <strong>卡住了 · {scene.fallback.title}</strong>
              <p>{scene.fallback.description}</p>
            </aside>
          ) : null}
          {sceneCriteria.length > 0 ? (
            <ul className="criteria">
              {sceneCriteria.map((item) => (
                <li key={item.id}>{item.title}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : (
        <section className="acceptance" aria-labelledby="acceptance-title">
          <h2 id="acceptance-title">这一课怎么算做完</h2>
          {lessonCriteria.length > 0 ? (
            <ul className="criteria">
              {lessonCriteria.map((item) => (
                <li key={item.id}>{item.title}</li>
              ))}
            </ul>
          ) : (
            <p className="verify">这一课没有单独的验收标准，做完最后一个场景就算完成。</p>
          )}
          {lesson.method ? <p className="method">判定方式：{lesson.method}</p> : null}
          {lesson.onFail ? <p className="method">没过怎么办：{lesson.onFail}</p> : null}
        </section>
      )}

      <nav className="pager">
        <button type="button" className="ghost" onClick={() => setStep(step - 1)} disabled={step === 0}>
          ← 上一步
        </button>
        {finished ? (
          <button type="button" className="primary" onClick={() => setStep(0)}>
            从头再看一遍
          </button>
        ) : (
          <button type="button" className="primary" onClick={() => setStep(step + 1)}>
            {step + 1 === total ? '做完这一步，看验收 →' : '做完这一步，下一步 →'}
          </button>
        )}
      </nav>
    </article>
  )
}
