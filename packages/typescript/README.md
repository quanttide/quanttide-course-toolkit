# quanttide-course

量潮课程领域 TypeScript SDK：课程、课时、场景、验收标准与课程清单的共通模型，以及课程服务客户端、课堂内容契约与内容客户端，供课程云 Lite、课堂 Lite 等应用复用。

模型字段以仓库根 `tests/schemas/` 与 `tests/fixtures/` 的契约体系为准；课程与课时的单一事实源是课程清单，课时按 `courseId` 归到课程上。

## 安装

```bash
npm install quanttide-course
```

## 使用

```ts
import {
  ClassroomClient,
  CourseClient,
  groupByLevel,
  lessonsOf,
  loadCourseList,
} from "quanttide-course";

const list = await loadCourseList();
const groups = groupByLevel(list);
const lessons = lessonsOf(list, list.courses[0]);

const client = new CourseClient({ baseUrl: "https://api.quanttide.com/qtcloud-course" });
const lesson = await client.fetchLesson(lessonId);
const scenes = await client.fetchScenes(lessonId);
const criteria = await client.fetchCriteria(lessonId);

const classroom = new ClassroomClient({ baseUrl: "https://api.quanttide.com/qtclass" });
const content = await classroom.fetchContent();
```

## 导出

| 类别 | 符号 |
|------|------|
| 课程常量 | `LEVELS` |
| 课程模型 | `Course`、`Lesson`、`LessonDetail`、`Scene`、`Criterion`、`Fallback`、`Step`、`Choice`、`Level`、`LevelGroup`、`CourseList`、`CourseId`、`CourseKey`、`CriterionId` |
| 课程函数 | `allCourses`、`lessonsOf`、`groupByLevel`、`getCourse`、`getLesson`、`lessonSlug`、`loadCourseList`、`parseCourseList` |
| 课程客户端 | `CourseClient`、`CourseClientOptions` |
| 学习云常量 | `COHORT_STATUS_LABEL`、`TASK_STATUSES` |
| 学习云模型 | `Cohort`、`CohortStatus`、`Enrollment`、`TaskStatus`、`TaskProgress`、`TaskSubmission`、`LearningSnapshot` |
| 学习云函数 | `allCohorts`、`cohortsOf`、`cohortById`、`allTaskProgress`、`taskProgressOf`、`statusLabel` |
| 课堂常量 | `SUPPORTED_CONTENT_VERSION` |
| 课堂模型 | `ClassroomCourse`、`ClassroomLesson`、`Difficulty`、`Example`、`Task`、`TaskDetail`、`LessonStep`、`LessonBlock`、`LessonStatus`、`Content`、`ContentErrorKind` |
| 课堂函数 | `allClassroomCourses`、`classroomCourseBySlug`、`examplesOf`、`allClassroomLessons`、`classroomLessonByName`、`publishedClassroomLessonsOf`、`allTasks`、`parseContent` |
| 课堂客户端 | `ClassroomClient`、`ClassroomClientOptions`、`ContentError` |

## 开发

```bash
npm install
npm run typecheck
npm test
npm run build
```

## 发布

推送 `typescript/vX.Y.Z` tag 触发 `.github/workflows/release-typescript.yml`（质量门校验 tag ↔ `package.json` ↔ CHANGELOG，再发布）。

当前版本 `0.1.0-rc.2`，待 `docs/api-references/typescript.md` 确认后发正式版。

## 许可

[Apache License 2.0](./LICENSE)
