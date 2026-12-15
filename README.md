# 量潮课程研发标准库

课程领域的共通代码标准库：封装领域模型、API 客户端等公共代码，供各应用与工具复用，提高系统一致性。课程与课时的单一事实源是课程清单（Lesson 带 courseId，Course 按外键取，不在课程上序列化）；场景与验收标准仍取服务端。TypeScript 核心包只承载课程云模型（Course / Lesson / Scene / Criterion），已标注废弃，待重新设计后再使用；学习云、众包与课堂展示模型归各自业务域，qtclass 复用课程云类型。

## 文档

文档站：<https://quanttide.github.io/quanttide-course-toolkit/>

## 项目结构

```
quanttide-course-toolkit/
├── AGENTS.md          # AI 开发指引
├── CHANGELOG.md       # 变更日志
├── ROADMAP.md         # 路线图
├── docs/              # MyST 文档站（API 参考）
├── packages/
│   ├── go/            # Go SDK
│   ├── python/        # Python SDK
│   ├── dart/          # Dart SDK
│   ├── typescript/    # TypeScript SDK（npm 包 quanttide-course，已废弃，待重新设计）
│   ├── rust/          # Rust SDK（crate 包 quanttide-course）
│   └── react/         # React 绑定（npm 包 react-quanttide-course）
└── tests/             # 跨语言契约测试与共享标本
```
