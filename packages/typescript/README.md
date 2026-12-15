# quanttide-course

> **已废弃**：本组件已停止维护，待重新设计后再使用。`0.1.0` 及之前的接口仅作历史记录保留，不再作为接入依据。

量潮课程云 TypeScript SDK：课程、课时、场景、验收标准与课程清单的共通模型，以及课程服务客户端。

本包只承载课程云事实源模型（`Course` / `Lesson` / `Scene` / `Criterion`）；班级与学员进度归学习云、任务归众包、课堂展示投影归 qtclass，均不在本包。

## 安装

```bash
npm install quanttide-course
```

## 使用

```ts
import {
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
```

## 导出

| 类别 | 符号 |
|------|------|
| 常量 | `LEVELS` |
| 类型别名 | `CourseId`、`CourseKey`、`LessonId`、`CriterionId`、`Level` |
| 模型 | `Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`、`Fallback`、`Step`、`Choice`、`LevelGroup`、`CourseList` |
| 函数 | `allCourses`、`lessonsOf`、`groupByLevel`、`getCourse`、`getLesson`、`lessonSlug`、`loadCourseList`、`parseCourseList` |
| 客户端 | `CourseClient`、`CourseClientOptions` |

源码按实体分模块：`course/`（课程与清单）、`lesson/`（课时与课时详情）、`scene/`（场景与步骤/分支/救援）、`criterion/`（验收标准）；对外统一从包根导出。

## 开发

```bash
npm install
npm run typecheck
npm test
npm run build
```

## 发布

推送 `typescript/vX.Y.Z` tag 触发 `.github/workflows/release-typescript.yml`（质量门校验 tag ↔ `package.json` ↔ CHANGELOG，再发布）。

当前版本 `0.1.0`，课程云 SDK 首个正式版。

## 许可

[Apache License 2.0](./LICENSE)
