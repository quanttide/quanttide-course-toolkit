# Changelog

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
