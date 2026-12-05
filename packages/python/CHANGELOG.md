# Changelog

## 未发布（0.2.0a1）

- **breaking**：模型升级 Lecture → Lesson 体系——Course / Lesson / Scene / Criterion / Step / Choice，字段与 qtcloud-course API camelCase 一一对应（snake_case 属性 + alias 边界转换）
- Scene 加 `body` / `fallback` / `sortOrder`，Lesson 加 `method` / `on_fail`：场景正文、救援方案、场景顺序与课时验收配置
- 移除 Lecture / Level

## 0.1.0

- 初始化项目结构
