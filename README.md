# 量潮课程研发标准库

课程领域的共通代码标准库：封装领域模型、API 客户端等公共代码，供各应用与工具复用，提高系统一致性。课程与课时的单一事实源是课程清单（Lesson 带 courseId，Course 按外键取，不在课程上序列化）；场景与验收标准仍取服务端。TypeScript 包按事实源分模块：`course/`（课程云）、`learning/`（学习云：班级、报名、任务进度与提交）、`classroom/`（qtclass 课堂展示投影与聚合载荷）。

## 项目结构

```
quanttide-course-toolkit/
├── AGENTS.md          # AI 开发指引
├── CHANGELOG.md       # 变更日志
├── ROADMAP.md         # 路线图
├── packages/
│   ├── go/            # Go SDK
│   ├── python/        # Python SDK（待迁移：Lecture → Lesson）
│   ├── dart/          # Dart SDK（待迁移：Lecture → Lesson）
│   ├── typescript/    # TypeScript SDK（npm 包 quanttide-course）
│   └── react/         # React 绑定（npm 包 react-quanttide-course）
└── tests/             # 跨语言契约测试与共享标本
```
