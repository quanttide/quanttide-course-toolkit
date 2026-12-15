# Changelog

## [Unreleased]

### Deprecated

- TypeScript SDK 标注废弃，待重新设计后再使用；`0.1.0` 及之前的接口仅作历史记录保留

## [0.1.0] - 2026-12-15

### Changed

- 课程云 TypeScript SDK 定稿首个正式版：`Course / Lesson / LessonContent / Scene / Criterion` 四实体模型与 `CourseClient`、课程清单取法稳定
- 两个 Lite 由 `0.1.0-rc.5` 切换至本正式版

## [0.1.0-rc.5] - 2026-12-15

### Changed

- `LessonDetail` 更名为 `LessonContent`（课时内容），导出、模型与 API 参考同步；公开导出符号随之变更

## [0.1.0-rc.4] - 2026-12-15

### Changed

- 源码按课程云实体拆分模块：`course/`（Course 与课程清单）、`lesson/`（Lesson / LessonDetail 与课时清单取法）、`scene/`（Scene / Step / Choice / Fallback）、`criterion/`（Criterion），避免文档与模块结构给人「只有课程、没有课时」的印象
- 公开导出不变，仍统一从包根导出；API 参考按实体重组并补典型流程

## [0.1.0-rc.3] - 2026-12-15

### Changed

- 收窄包边界为课程云自身模型与客户端：只保留 `Course`、`Lesson`、`LessonDetail`、`Scene`、`Criterion`、课程清单取法与 `CourseClient`，新增 `LessonId` 类型
- 移除课堂展示、学习云与众包模型：`ClassroomCourse`、`ClassroomLesson`、`Cohort`、`Enrollment`、`Task`、`TaskProgress`、`TaskSubmission`、`Content`、`ClassroomClient`、`parseContent` 等归各自业务域，不再从课程云 SDK 导出
- 阅读边界：课程云只负责 `Course / Lesson / Scene / Criterion`；学习云负责班级与学员进度，众包负责任务，qtclass-provider 负责课堂展示投影

## [0.1.0-rc.2] - 2026-12-15

### Changed

- 模块边界按事实源显式拆分：`course/`（课程云）、`learning/`（学习云）、`classroom/`（qtclass-provider 课堂展示投影）；统一入口保持不变
- 班级、报名、任务进度与提交归入学习云模型：`Cohort`、`Enrollment`、`TaskProgress`、`TaskSubmission`；`Enrollment` 明确不属于静态课堂内容载荷
- 任务定义与学员进度拆分：`Task` 不再带 `status`；新增 `TaskProgress` / `TaskSubmission`、`allTaskProgress`、`taskProgressOf`；`TaskDetail.status` 明确为业务状态
- 课堂展示实体补齐来源标识：`ClassroomCourse.id` / `sourceCourseId`，`ClassroomLesson.id` / `sourceLessonId`；新增 `CourseKey`、`CourseId`、`CriterionId`、`Difficulty` 类型别名与枚举
- `CourseKey` 统一说明：课程云 `Course.name`、课堂课程 `slug`、班级/示例/课时外键都指向课程键
- `Scene.criteria` / `LessonDetail.criteria` 明确为 `Criterion` 实体 ID 引用列表
- `Scene.videoUrl` 改为可选（图文场景不填，不用空字符串表示缺失）
- 课堂内容契约升到 version 2：新增 `taskProgress` 集合；`parseContent` 升级为逐字段结构校验（必填字段、类型、枚举、嵌套步骤/块/详情）
- `ContentError` 增加 `kind` 区分 `http` / `network` / `parse`，网络异常不再冒充 HTTP 错误

## [0.1.0-rc.1] - 2026-12-15

### Changed

- qtclass-lite 接入通过（模型、内容服务与内容闸门均已切换），本版无接口变更，定为 `0.1.0` 候选版

## [0.1.0-beta.1] - 2026-12-15

### Added

- 课堂内容契约：`ClassroomCourse`、`ClassroomLesson`、`Cohort`、`Example`、`Task`、`LessonStep`、`LessonBlock`、`Content` 等 qtclass-provider 载荷模型与状态常量
- 课堂纯取法：`allClassroomCourses`、`classroomCourseBySlug`、`allCohorts`、`cohortsOf`、`cohortById`、`examplesOf`、`allClassroomLessons`、`classroomLessonByName`、`publishedClassroomLessonsOf`、`allTasks`、`statusLabel`
- `ClassroomClient`（`fetchContent`）、`parseContent`、`ContentError` 与 `SUPPORTED_CONTENT_VERSION`

## [0.1.0-alpha.2] - 2026-12-15

### Fixed

- 多文件 ESM 产物的相对导入补 `.js` 扩展名，避免被 Node ESM 直接加载时解析失败

## [0.1.0-alpha.1] - 2026-12-15

### Added

- 初始化 TypeScript 核心包：对齐课程契约的 `Course` / `Lesson` / `Scene` / `Criterion` 模型，以及 `Fallback` / `Step` / `Choice` / `Level` / `LevelGroup` / `CourseList` 类型
- 课程清单辅助函数：`allCourses`、`lessonsOf`、`groupByLevel`、`getCourse`、`getLesson`、`lessonSlug`、`parseCourseList`、`loadCourseList`
- 课程服务客户端 `CourseClient`：`fetchLesson` / `fetchScenes` / `fetchCriteria`，基址由使用方注入
