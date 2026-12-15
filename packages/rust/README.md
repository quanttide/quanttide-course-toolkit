# quanttide-course Rust 库

课程研发领域 Rust 语言工具包：课程云事实源模型的 Rust 绑定。

只承载课程云模型——`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`（含 `Step` / `Choice` / `Fallback`）、课程清单取法与 API 路由路径；学习云、众包与课堂展示投影不在本包范围。

## 安装

在 `Cargo.toml` 中添加：

```toml
[dependencies]
quanttide-course = "0.1.0"
```

## 使用

```rust
use quanttide_course::{
    LessonContent, Scene, lesson_scenes_path, parse_courses, get_course, lessons_of, get_lesson,
};

let courses = parse_courses(include_str!("courses.json"))?;
let course = get_course(&courses, "production-internship").unwrap();
let lessons = lessons_of(course);
let lesson = get_lesson(lessons, "lesson1-story");

let content: LessonContent = serde_json::from_str(raw_content)?;
let scene: Scene = serde_json::from_str(raw_scene)?;
let scenes_path = lesson_scenes_path(&content.id); // /lessons/{id}/scenes
```

## API 参考

见 [docs/api-references/rust.md](../../docs/api-references/rust.md)。

## 测试

```bash
cargo fmt --check
cargo test --locked
cargo clippy --locked --all-targets -- -D warnings
```

## 发布

打 `rust/vX.Y.Z` 标签推送到远端，由 `.github/workflows/release-rust.yml` 校验并发布到 crates.io。版本节奏与 TypeScript / React / Dart 先例一致：alpha → beta → rc → 正式版。

## 许可

[CC-BY-4.0](./LICENSE)
