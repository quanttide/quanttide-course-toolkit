# Dart API 参考

pub.dev 包 `quanttide_course`，当前版本 `0.2.0-beta.1`（预发布）。入口 `lib/quanttide_course.dart`。

本包是课程云 Dart 绑定，只承载**课程云**事实源模型：课程 `Course`、课时 `Lesson` / `LessonContent`、场景 `Scene`、验收标准 `Criterion`。学习云（班级、报名、学员进度）、众包（任务）与课堂展示投影不在本包范围。

```yaml
dependencies:
  quanttide_course: ^0.2.0-beta.1
```

## 领域边界

| 归属 | 实体 | 说明 |
|------|------|------|
| 课程云 | `Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion` | 本包全部内容 |
| 学习云 | 班级、报名、学员任务进度与提交 | 不在本包 |
| 众包（crowd） | 任务定义与任务进度 | 不在本包 |
| qtclass-provider | 课堂展示投影、示例、聚合 `/content` | 不在本包；qtclass 复用课程云类型与模型 |

HTTP 客户端不在本包内：当前两个 Studio 通过 qtclass provider 取内容，不直连课程云；若后续需要直连课程服务，再单独补 `CourseClient` 与路由构造函数。

## 导出总览

类：

- 模型：`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`、`Step`、`Choice`、`Fallback`

常量：

- `levels`

函数：

- `parseCourses`、`groupByLevel`、`getCourse`、`lessonsOf`、`lessonSlug`、`getLesson`

## 模型

所有模型均为不可变值对象，提供 `factory X.fromJson(Map<String, dynamic>)` 与 `Map<String, dynamic> toJson()`；`toJson` 不输出值为 `null` 的可选字段。

### 课程

```dart
const List<String> levels = ['通识', '学科', '领域', '职业'];

class Course {
  final String id;          // 课程 UUID，跨系统认课用
  final String title;       // 课程名
  final String name;        // 路由短名（课程键），与显示名分开
  final String level;       // 通识 / 学科 / 领域 / 职业
  final String description; // 课程介绍

  List<Lesson> get lessons; // 课时不进课程 JSON：按 courseId 挂上来，装载前为空
  Course attachLessons(List<Lesson> lessons);
}
```

### 课时

`Lesson` 是课程清单里的课时条目，`LessonContent` 是课程服务返回的课时内容，两者不是同一种读法。

```dart
class Lesson {
  final String title;
  final String? id;     // 课程服务里的课时 ID；只有结构化正文的课时才有
  final String courseId; // 所属课程 ID（库里的外键）
  final String content;  // 课件路径，相对课程仓的 profile 目录
}

class LessonContent {
  final String id;
  final String courseId;
  final String title;
  final String? description;
  final int? sortOrder;
  final String? status;
  final String? method;      // 课时验收的判定方式
  final String? onFail;      // 课时验收未通过时的处置
  final List<String> criteria; // 课时级验收标准 ID 引用
}
```

### 场景

```dart
class Fallback {
  final String title;       // 卡住的情形
  final String description; // 处置办法
}

class Step {
  final int order;
  final String content;
}

class Choice {
  final String label;
  final String targetSceneId;
}

class Scene {
  final String id;
  final String lessonId;
  final String? title;
  final String slug;
  final String? videoUrl;    // 视频场景填写；图文场景省略，不用空字符串表示缺失
  final String? body;        // 场景正文（Markdown；视频场景留空）
  final List<Step> steps;
  final String? verifyTip;   // 验证方式
  final Fallback? fallback;  // 做不下去时的救援方案
  final List<Choice> choices; // 分支选项（空数组表示终结）
  final int? sortOrder;
  final List<String> criteria; // 引用 Criterion 实体 ID，不是文本摘要
}
```

### 验收标准

```dart
class Criterion {
  final String id;
  final String lessonId;
  final String? sceneId; // 空表示课时级验收标准
  final String title;    // 标准名称
  final String description; // 判定规则（什么算做对）
}
```

## 常量

| 符号 | 值 | 说明 |
|------|----|------|
| `levels` | `['通识', '学科', '领域', '职业']` | 课程四段的先后顺序 |

## 函数

### 课程清单

| 函数 | 签名 | 说明 |
|------|------|------|
| `parseCourses` | `List<Course> parseCourses(Object? data)` | 解析课程清单（`courses` 与 `lessons` 两张表），课时按 `courseId` 挂到课程上；缺表或形状不对抛 `FormatException` |
| `groupByLevel` | `Map<String, List<Course>> groupByLevel(List<Course> courses)` | 按 `levels` 顺序分组；空段不出现 |
| `getCourse` | `Course? getCourse(List<Course> courses, String name)` | 按课程键找课程；找不到返回 `null` |

### 课时清单

| 函数 | 签名 | 说明 |
|------|------|------|
| `lessonsOf` | `List<Lesson> lessonsOf(Course course)` | 这门课的课时，按挂载顺序（等价于 `course.lessons`） |
| `lessonSlug` | `String lessonSlug(String content)` | 课时落位：嵌套目录取课时目录名，平铺课件取文件名 |
| `getLesson` | `Lesson? getLesson(List<Lesson> lessons, String slug)` | 按路由里的课时 slug 找课时；找不到返回 `null` |

## 失败语义与空值约定

- 可选字段缺失用 `null`（JSON 中省略），不用空字符串代替业务上的「没有」；`Scene.videoUrl` 即为可选示例。
- 必填字段缺失由 `fromJson` 抛 `TypeError` / `FormatException`；`parseCourses` 对非映射、缺 `courses` 或 `lessons` 的情况统一抛 `FormatException('课程清单格式不对')`。
- 场景/课时的 `criteria` 只存 `Criterion` 实体 ID，不存文本摘要；Criterion 实体由课程服务返回。
- `Scene.choices` 契约字段始终存在（空数组表示终结场景）；模型缺字段时按空列表处理。

## 典型流程

### 读取课程清单

```dart
import 'dart:convert';
import 'package:quanttide_course/quanttide_course.dart';

final courses = parseCourses(jsonDecode(raw));
final course = getCourse(courses, 'production-internship');
final lessons = course == null ? const <Lesson>[] : lessonsOf(course);
final lesson = getLesson(lessons, 'lesson1-story');
```

### 读取课时内容（qtclass `/content` 或课程服务响应）

```dart
final content = LessonContent.fromJson(
  rawLesson['content'] as Map<String, dynamic>,
);
final scenes = (rawLesson['scenes'] as List<dynamic>)
    .map((item) => Scene.fromJson(item as Map<String, dynamic>))
    .toList();
final criteria = (rawLesson['criteria'] as List<dynamic>)
    .map((item) => Criterion.fromJson(item as Map<String, dynamic>))
    .toList();
```

## 消费者接入

- `apps/qtclass/src/studio`：`lib/services/course_content.dart` 用本包解析 qtclass provider `GET /content`（version 3）的 `lessons[].content / scenes / criteria`，课时内容页按 `LessonContent / Scene / Criterion` 渲染；`Course / Lesson` 目录仍用应用侧展示投影，不替换。
- `apps/qtcloud-course/src/studio`：`lib/services/lesson_cloud.dart` 把 profile 课时 `index.json` 映射为 `LessonContent / Scene / Criterion` 并做「课程云结构」预览；Markdown 写作与 `index.json` 的写回同步尚未确定。

## 版本与发布

pub 版本不带 `v` 前缀；发布 tag 为 `dart/vX.Y.Z`。版本节奏与 TypeScript / React 先例一致：从 `0.2.0-alpha.1` 起迭代，遇到问题递增 alpha；完成后升 beta，通过后发 rc，验收后发正式版。

当前 `0.2.0-beta.1`；`LessonContent` 与课程清单取法已落地，并在 qtclass Studio 验证。
