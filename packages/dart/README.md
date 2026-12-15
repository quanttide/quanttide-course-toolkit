# quanttide_course

量潮课程研发 Dart SDK：课程云事实源模型的 Dart 绑定。

只承载课程云模型——`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`（含 `Step` / `Choice` / `Fallback`）以及课程清单取法；学习云、众包与课堂展示投影不在本包范围。

## 安装

```yaml
dependencies:
  quanttide_course: ^0.2.0-beta.1
```

## 使用

```dart
import 'package:quanttide_course/quanttide_course.dart';

final courses = parseCourses(jsonDecode(rawCatalog));
final course = getCourse(courses, 'production-internship');
final lessons = course == null ? const <Lesson>[] : lessonsOf(course);

final content = LessonContent.fromJson(rawLessonContent);
final scene = Scene.fromJson(rawScene);
final criterion = Criterion.fromJson(rawCriterion);
```

## API 参考

见 [docs/api-references/dart.md](../../docs/api-references/dart.md)。

## 开发

```bash
dart pub get
dart analyze lib/ test/
dart test
```

## 发布

打 `dart/vX.Y.Z` 标签推送到远端，由 `.github/workflows/publish-dart.yml` 发布到 pub.dev。版本节奏与 TypeScript / React 先例一致：alpha → beta → rc → 正式版。

## 许可

[Apache License 2.0](./LICENSE)
