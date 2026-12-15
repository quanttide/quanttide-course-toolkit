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
| `packages/dart` | pub.dev `quanttide_course` | `0.2.0` | `dart/v0.2.0`（此前 `alpha.1` / `alpha.2` / `beta.1`，旧版 `dart/v0.1.0`、`dart/v0.1.1`） | 已定稿；Lesson 体系模型、`LessonContent` 与课程清单取法，两个 Studio 接入验证 |
| `packages/python` | PyPI `quanttide-course` | `0.1.0-alpha.1` | 未发布 | 版本基线 `0.1.0-alpha.1`，暂时不动；无 tag / Release / 发布工作流；无外部引用 |
| `packages/rust` | crates.io `quanttide-course` | `0.1.0-alpha.2` | `rust/v0.1.0-alpha.2`（此前 `alpha.1`） | 已发预发布；Lesson 体系课程云模型、课程清单取法与 API 路由常量 / 路径构造函数，两个 CLI 接入验证 |

## 跨语言契约

- 正本：`tests/schemas/`、`tests/fixtures/`，JSON 标签以服务端 API camelCase 为准
- Go：契约测试通过
- TypeScript / React：`npm test`、`npm run typecheck`、`npm run build` 通过
- Python：`uv run pytest` 4 项通过
- Dart：`dart test` 8 项通过
- Rust：`cargo test` 11 项通过（`cargo fmt --check`、`cargo clippy -D warnings` 通过）

## 消费者引用

- `quanttide-course`（npm）：`apps/qtcloud-course/src/lite`、`apps/qtclass/src/lite` 已用 `0.1.0`
- `react-quanttide-course`（npm）：`apps/qtcloud-course/src/lite`、`apps/qtclass/src/lite` 已用 `0.1.0`（`LessonContentView` / `ContentGate`）
- `quanttide_course`（pub.dev）：`apps/qtclass/src/studio` 已用 `^0.2.0`（课时内容页读 `/content` 的 `LessonContent / Scene / Criterion`）；`apps/qtcloud-course/src/studio` 已用 `^0.2.0`（课时 `index.json` → 课程云结构预览）
- `quanttide-course`（PyPI）：无引用
- `quanttide-course`（crates.io）：`apps/qtcloud-course/src/cli` 已用 `0.1.0-alpha.2`（`api` 读写模型与路由路径）；`apps/qtclass/src/cli` 已用 `0.1.0-alpha.2`（`content validate` 校验 `/content` 内嵌课程云模型）

## 决策与待收口

- **Dart**：已定稿 `0.2.0`（Lesson 体系）；旧 `0.1.1`（Lecture/freezed）留在 pub.dev 历史版本。
- **qtcloud-course Studio**：已开始接入 Dart SDK（`index.json` 映射为 `LessonContent / Scene / Criterion` 做结构预览）；Markdown 块模型与 `index.json` / 课程云模型的双向同步尚未定。
- **Python**：版本基线定为 `0.1.0-alpha.1`，暂时不动；后续推进时再处理 PyPI 发布与发布工作流。
- **Rust**：`0.1.0-alpha.2` 补 API 路由常量 / 路径构造函数并已发布 crates.io（`release-rust.yml` 跑通，令牌已配置）；下一个版本按先例继续 alpha → beta → rc → 正式版。
- `README.md` / `AGENTS.md` 引用的 `ROADMAP.md` 在仓库中不存在。
