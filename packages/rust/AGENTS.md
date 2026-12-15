# AGENTS.md - quanttide-course Rust 库

## 项目结构

```
packages/rust/
├── AGENTS.md       # 本文件
├── CHANGELOG.md    # 版本变更记录
├── Cargo.toml      # Rust 包配置
├── README.md       # 项目说明
├── src/
│   ├── lib.rs      # 库入口与导出
│   ├── api.rs      # 课程域 API 路由常量与路径构造函数
│   ├── course.rs   # Course
│   ├── lesson.rs   # Lesson / LessonContent
│   ├── scene.rs    # Scene / Step / Choice / Fallback
│   ├── criterion.rs # Criterion
│   └── catalog.rs  # 课程清单取法与 LEVELS
└── tests/
    ├── api.rs      # 路由规格测试
    ├── contract.rs # 契约测试
    └── package.rs  # 集成冒烟
```

## 事实源

领域模型与规格以 `quanttide-course/docs/specification` 为准；本库只做表达，不定义领域。
