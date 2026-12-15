# Rust API 参考

crates.io 包 `quanttide-course`（`lib` 名 `quanttide_course`），当前版本 `0.1.0-alpha.2`（预发布）。入口 `src/lib.rs`。

本包是课程云 Rust 绑定，只承载**课程云**事实源模型：课程 `Course`、课时 `Lesson` / `LessonContent`、场景 `Scene`、验收标准 `Criterion`。学习云（班级、报名、学员进度）、众包（任务）与课堂展示投影不在本包范围。

```toml
[dependencies]
quanttide-course = "0.1.0-alpha.2"
serde_json = "1"
```

## 领域边界

| 归属 | 实体 | 说明 |
|------|------|------|
| 课程云 | `Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion` | 本包全部内容 |
| 学习云 | 班级、报名、学员任务进度与提交 | 不在本包 |
| 众包（crowd） | 任务定义与任务进度 | 不在本包 |
| qtclass-provider | 课堂展示投影、示例、聚合 `/content` | 不在本包；qtclass 复用课程云类型与模型 |

HTTP 客户端不在本包内：消费方自行发请求；课程域 API 路由模板与路径构造函数随包提供（见「API 路由」）。

## 导出总览

模型（均派生 `serde::Serialize` / `serde::Deserialize`，JSON 标签为 camelCase）：

- `Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`、`Step`、`Choice`、`Fallback`

常量：

- `LEVELS`、`DOMAIN`、`VERSION`
- `ROUTE_COURSES`、`ROUTE_LESSONS`、`ROUTE_SCENES`、`ROUTE_CRITERIA`
- `ROUTE_COURSE`、`ROUTE_LESSON`、`ROUTE_SCENE`、`ROUTE_CRITERION`
- `ROUTE_COURSE_LESSONS`、`ROUTE_LESSON_SCENES`、`ROUTE_LESSON_CRITERIA`、`ROUTE_SCENE_CRITERIA`

函数：

- `parse_courses`、`group_by_level`、`get_course`、`lessons_of`、`lesson_slug`、`get_lesson`
- `course_path`、`lesson_path`、`scene_path`、`criterion_path`
- `course_lessons_path`、`lesson_scenes_path`、`lesson_criteria_path`、`scene_criteria_path`

## 模型

可选字段为 `Option<T>`，序列化时省略 `None`；列表字段缺省为空数组。

### 课程

```rust
pub const LEVELS: [&str; 4] = ["通识", "学科", "领域", "职业"];

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Course {
    pub id: String,          // 课程 UUID，跨系统认课用
    pub title: String,       // 课程名
    pub name: String,        // 路由短名（课程键），与显示名分开
    pub level: String,       // 通识 / 学科 / 领域 / 职业
    pub description: String, // 课程介绍
    // lessons 不进 JSON：按 courseId 挂上来，见 Course::lessons / attach_lessons
}

impl Course {
    pub fn new(id: impl Into<String>, title: impl Into<String>, name: impl Into<String>, level: impl Into<String>, description: impl Into<String>) -> Self;
    pub fn lessons(&self) -> &[Lesson];
    pub fn attach_lessons(&mut self, lessons: &[Lesson]);
}
```

### 课时

`Lesson` 是课程清单里的课时条目，`LessonContent` 是课程服务返回的课时内容，两者不是同一种读法。

```rust
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Lesson {
    pub title: String,
    pub id: Option<String>,     // 课程服务里的课时 ID；只有结构化正文的课时才有
    pub course_id: String,      // 所属课程 ID（库里的外键）
    pub content: String,        // 课件路径，相对课程仓的 profile 目录
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LessonContent {
    pub id: String,
    pub course_id: String,
    pub title: String,
    pub description: Option<String>,
    pub sort_order: Option<i32>,
    pub status: Option<String>,
    pub method: Option<String>, // 课时验收的判定方式
    pub on_fail: Option<String>, // 课时验收未通过时的处置
    pub criteria: Vec<String>,  // 课时级验收标准 ID 引用
}
```

### 场景

```rust
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Fallback {
    pub title: String,       // 卡住的情形
    pub description: String, // 处置办法
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct Step {
    pub order: i32,
    pub content: String,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Choice {
    pub label: String,
    pub target_scene_id: String,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Scene {
    pub id: String,
    pub lesson_id: String,
    pub title: Option<String>,
    pub slug: String,
    pub video_url: Option<String>, // 视频场景填写；图文场景省略，不用空字符串表示缺失
    pub body: Option<String>,      // 场景正文（Markdown；视频场景留空）
    pub steps: Vec<Step>,
    pub verify_tip: Option<String>,
    pub fallback: Option<Fallback>,
    pub choices: Vec<Choice>,      // 分支选项（空数组表示终结）
    pub sort_order: Option<i32>,
    pub criteria: Vec<String>,     // 引用 Criterion 实体 ID，不是文本摘要
}
```

### 验收标准

```rust
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Criterion {
    pub id: String,
    pub lesson_id: String,
    pub scene_id: Option<String>, // 空表示课时级验收标准
    pub title: String,
    pub description: String,      // 判定规则（什么算做对）
}
```

## 常量

| 符号 | 值 | 说明 |
|------|----|------|
| `LEVELS` | `["通识", "学科", "领域", "职业"]` | 课程四段的先后顺序 |
| `DOMAIN` | `"course-development"` | 领域英文名 |
| `VERSION` | `CARGO_PKG_VERSION` | 包版本 |

## 函数

### 课程清单

| 函数 | 签名 | 说明 |
|------|------|------|
| `parse_courses` | `fn parse_courses(json: &str) -> Result<Vec<Course>, serde_json::Error>` | 解析课程清单（`courses` 与 `lessons` 两张表），课时按 `courseId` 挂到课程上；缺表或 JSON 字段不符返回 `serde_json::Error` |
| `group_by_level` | `fn group_by_level(courses: &[Course]) -> Vec<LevelGroup<'_>>` | 按 `LEVELS` 顺序分组；空段不出现 |
| `get_course` | `fn get_course<'a>(courses: &'a [Course], name: &str) -> Option<&'a Course>` | 按课程键找课程 |

`LevelGroup<'a>` 字段为 `level: &'static str` 与 `courses: Vec<&'a Course>`。

### 课时清单

| 函数 | 签名 | 说明 |
|------|------|------|
| `lessons_of` | `fn lessons_of(course: &Course) -> &[Lesson]` | 这门课的课时，按挂载顺序（等价于 `course.lessons()`） |
| `lesson_slug` | `fn lesson_slug(content: &str) -> &str` | 课时落位：嵌套目录取课时目录名，平铺课件取文件名 |
| `get_lesson` | `fn get_lesson<'a>(lessons: &'a [Lesson], slug: &str) -> Option<&'a Lesson>` | 按路由里的课时 slug 找课时 |

### API 路由

路由模板是 qtcloud-course 服务端路由表的唯一事实源；路径构造函数替换 `{参数}` 段，不做 URL 编码（由调用方决定）：

```rust
pub const ROUTE_COURSES: &str = "/courses";
pub const ROUTE_LESSONS: &str = "/lessons";
pub const ROUTE_SCENES: &str = "/scenes";
pub const ROUTE_CRITERIA: &str = "/criteria";

pub const ROUTE_COURSE: &str = "/courses/{id}";
pub const ROUTE_LESSON: &str = "/lessons/{id}";
pub const ROUTE_SCENE: &str = "/scenes/{id}";
pub const ROUTE_CRITERION: &str = "/criteria/{id}";

pub const ROUTE_COURSE_LESSONS: &str = "/courses/{courseId}/lessons";
pub const ROUTE_LESSON_SCENES: &str = "/lessons/{lessonId}/scenes";
pub const ROUTE_LESSON_CRITERIA: &str = "/lessons/{lessonId}/criteria";
pub const ROUTE_SCENE_CRITERIA: &str = "/scenes/{sceneId}/criteria";

pub fn course_path(id: &str) -> String;
pub fn lesson_path(id: &str) -> String;
pub fn scene_path(id: &str) -> String;
pub fn criterion_path(id: &str) -> String;
pub fn course_lessons_path(course_id: &str) -> String;
pub fn lesson_scenes_path(lesson_id: &str) -> String;
pub fn lesson_criteria_path(lesson_id: &str) -> String;
pub fn scene_criteria_path(scene_id: &str) -> String;
```

## 失败语义与空值约定

- 可选字段缺失为 `None`（JSON 中省略），不用空字符串代替业务上的「没有」；`Scene.video_url` 即为可选示例。
- `parse_courses` 对非 JSON、缺 `courses` 或 `lessons` 的情况返回 `serde_json::Error`。
- 场景/课时的 `criteria` 只存 `Criterion` 实体 ID，不存文本摘要；Criterion 实体由课程服务返回。
- `Scene.choices` 契约字段始终存在（空数组表示终结场景）；`steps` / `choices` / `criteria` 缺省为空数组。

## 典型流程

```rust
use quanttide_course::{get_course, get_lesson, lessons_of, parse_courses};

let courses = parse_courses(raw_catalog)?;
let course = get_course(&courses, "production-internship");
let lessons = course.map(lessons_of).unwrap_or(&[]);
let lesson = get_lesson(lessons, "lesson1-story");
```

课时内容（qtclass `/content` 或课程服务响应）：

```rust
use quanttide_course::{Criterion, LessonContent, Scene};

let content: LessonContent = serde_json::from_value(raw_content)?;
let scenes: Vec<Scene> = serde_json::from_value(raw_scenes)?;
let criteria: Vec<Criterion> = serde_json::from_value(raw_criteria)?;
```

## 版本与发布

crate 版本不带 `v` 前缀；发布 tag 为 `rust/vX.Y.Z`。版本节奏与 TypeScript / React / Dart 先例一致：从 `0.1.0-alpha.1` 起迭代（alpha → beta → rc → 正式版）。

当前 `0.1.0-alpha.2`（预发布）。
