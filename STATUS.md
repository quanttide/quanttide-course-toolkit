# STATUS

`quanttide-course-toolkit` 各包与跨语言契约的当前状态快照。快照有时效，以最新提交为准。

> 快照日期：2026-12-15
> 仓库：quanttide/quanttide-course-toolkit

## packages/ — 语言包与 React 绑定

| scope | 分发 | 本地版本 | 发布 | 现状 |
|:--|:--|:--|:--|:--|
| `packages/go` | Go 模块 | `0.1.0` | `go/v0.1.0`（别名 `packages/go/v0.1.0`） | 已定稿；Lesson 体系，契约测试通过 |
| `packages/typescript` | npm `quanttide-course` | `0.1.0` | `typescript/v0.1.0` | 已定稿；课程云 `Course / Lesson / LessonContent / Scene / Criterion`、清单取法与 `CourseClient` |
| `packages/react` | npm `react-quanttide-course` | `0.1.0` | `react/v0.1.0` | 已定稿；`ContentGate` / `LessonContentView`，课程云 Lite 与课堂 Lite 共用 |
| `packages/dart` | pub.dev `quanttide_course` | `0.2.0-alpha.1` | `dart/v0.1.0`、`dart/v0.1.1` | 线上 `0.1.1` 仍是旧 Lecture/freezed 版；本地已迁 Lesson，未发布 |
| `packages/python` | PyPI `quanttide-course` | `0.2.0a1` | 未发布 | 无 tag / Release / 发布工作流；无外部引用 |

## 跨语言契约

- 正本：`tests/schemas/`、`tests/fixtures/`，JSON 标签以服务端 API camelCase 为准
- Go：契约测试通过
- TypeScript / React：`npm test`、`npm run typecheck`、`npm run build` 通过
- Python：`uv run pytest` 4 项通过
- Dart：`dart test` 4 项通过

## 消费者引用

- `quanttide-course`（npm）：`apps/qtcloud-course/src/lite`、`apps/qtclass/src/lite` 已用 `0.1.0`
- `react-quanttide-course`（npm）：`apps/qtcloud-course/src/lite`、`apps/qtclass/src/lite` 已用 `0.1.0`（`LessonContentView` / `ContentGate`）
- `quanttide_course`（pub.dev）：`apps/qtclass/src/studio/pubspec.yaml` 仍声明 `^0.1.1`，但代码中已无 `package:quanttide_course` import，实际未使用
- `quanttide-course`（PyPI）：无引用

## 待决策 / 待收口

- **Dart**：pub.dev 已上线 `0.1.0` / `0.1.1`（2026-05-15），线上最新版为旧 Lecture/freezed 模型；本地 `0.2.0-alpha.1` 已迁 Lesson，但与当前契约仍有差异（如 `Scene.videoUrl` 仍为必填）。`qtclass/src/studio` 的依赖声明未使用。待决策：retract / discontinued 旧版后清掉，还是继续迁移并发布 `0.2.0`？
- **Python**：未发布、未引用，可直接清理；当前源码已无 Lecture 过时代码，过时的是 CHANGELOG 历史与 README / AGENTS 的「待迁移：Lecture → Lesson」表述。
- `README.md` / `AGENTS.md` 的「待迁移：Lecture → Lesson」与根 `CHANGELOG.md` 的「python/dart 旧契约测试挂起待迁移」均已与当前代码不符，待随 python / dart 决策同步。
- `README.md` / `AGENTS.md` 引用的 `ROADMAP.md` 在仓库中不存在。
