# Changelog

## 未发布（0.2.0-alpha.1）

- **breaking**：模型升级 Lecture → Lesson 体系——Course / Lesson / Scene / Criterion / Step / Choice，JSON key 与 qtcloud-course API 一一对应；改为普通类（去除 freezed 代码生成依赖）

- Scene 加 `body` / `fallback` / `sortOrder`，Lesson 加 `method` / `onFail`：场景正文、救援方案、场景顺序与课时验收配置

## 0.1.1

- Level 枚举增加 label getter 用于 UI 显示

## 0.1.0

- 初始化项目结构
