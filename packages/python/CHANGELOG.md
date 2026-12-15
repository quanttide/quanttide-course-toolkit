# Changelog

## 未发布（0.1.0-alpha.1）

- **breaking**：模型升级 Lesson 体系——Course / Lesson / Scene / Criterion / Step / Choice / Fallback，字段与 qtcloud-course API camelCase 一一对应（snake_case 属性 + alias 边界转换）
- 按课程清单口径：`Course` 只留 id / title / name / level / description，课时不在课程上序列化，按 `course_id` 挂到课程；`Lesson` 带 `course_id` / `content` / 可选 `id`
- `Scene` 补 `body` / `fallback` / `sort_order` / `verify_tip` / `steps` / `choices` / `criteria`，移除 Lecture / Level

## 历史

- 初始化项目结构
