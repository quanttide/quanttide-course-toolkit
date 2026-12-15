# 量潮课程研发标准库

课程领域的共通代码标准库：封装课程云领域模型、课程清单取法与 API 契约，供课程云、课堂与各端复用。

课程云拥有 `Course / Lesson / LessonContent / Scene / Criterion`，是课程内容的事实源；本库只承载这套课程云模型与访问契约，学习云（班级、报名、学员进度）、众包（任务）与 qtclass-provider 的课堂展示投影不在本库范围。

## 内容

### API 参考

- [Go API 参考](api-references/go.md) —— `packages/go` 的课程云模型、清单取法与路由常量
- [TypeScript API 参考](api-references/typescript.md) —— `quanttide-course` 的模型、清单取法与 `CourseClient`（**已废弃**，待重新设计后再使用）
- [React API 参考](api-references/react.md) —— `react-quanttide-course` 的 `ContentGate` 与 `LessonContentView`
- [Dart API 参考](api-references/dart.md) —— `quanttide_course` 的课程云模型与清单取法
- [Rust API 参考](api-references/rust.md) —— `quanttide-course` 的课程云模型、清单取法与 API 路由路径

## 领域边界

- 课程云：`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion` —— 本库全部内容
- 学习云：班级、报名、学员任务进度与提交 —— 不在本库
- 众包（crowd）：任务定义与任务进度 —— 不在本库
- qtclass-provider：课堂展示投影、示例、聚合 `/content` —— 不在本库；qtclass 复用课程云类型与模型
