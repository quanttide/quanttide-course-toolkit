/// 课程领域模型：课程与课时，加场景与验收标准 Criterion。
///
/// 课程与课时以课程清单为准（Course 凭 courseId 取 Lesson）；场景与验收标准仍以
/// qtcloud-course 服务端为准。JSON key 与 camelCase 标签一一对应。
library;

/// 课程四段的先后顺序。
const List<String> levels = ['通识', '学科', '领域', '职业'];

/// 解析 Map 字段的窄化辅助。
T _require<T>(Map<String, dynamic> json, String key) => json[key] as T;

List<T> _listOf<T>(Object? raw, T Function(Map<String, dynamic>) fromJson) =>
    (raw as List?)?.cast<Map<String, dynamic>>().map(fromJson).toList() ?? [];

Map<String, dynamic> _compact(Map<String, dynamic> json) =>
    json..removeWhere((_, v) => v == null);

class Lesson {
  final String title;
  /// 课程服务里的课时 ID；只有结构化正文的课时才有
  final String? id;
  /// 所属课程的 ID（库里的外键）
  final String courseId;
  /// 课件路径，相对课程仓的 profile 目录
  final String content;

  const Lesson({
    required this.title,
    required this.courseId,
    required this.content,
    this.id,
  });

  factory Lesson.fromJson(Map<String, dynamic> json) => Lesson(
        title: _require(json, 'title'),
        id: json['id'],
        courseId: _require(json, 'courseId'),
        content: _require(json, 'content'),
      );

  Map<String, dynamic> toJson() => _compact({
        'title': title,
        'id': id,
        'courseId': courseId,
        'content': content,
      });
}

class LessonContent {
  final String id;
  final String courseId;
  final String title;
  final String? description;
  final int? sortOrder;
  final String? status;
  /// 课时验收的判定方式
  final String? method;
  /// 课时验收未通过时的处置
  final String? onFail;
  /// 课时级验收标准 ID 引用
  final List<String> criteria;

  const LessonContent({
    required this.id,
    required this.courseId,
    required this.title,
    this.description,
    this.sortOrder,
    this.status,
    this.method,
    this.onFail,
    this.criteria = const [],
  });

  factory LessonContent.fromJson(Map<String, dynamic> json) => LessonContent(
        id: _require(json, 'id'),
        courseId: _require(json, 'courseId'),
        title: _require(json, 'title'),
        description: json['description'] as String?,
        sortOrder: json['sortOrder'] as int?,
        status: json['status'] as String?,
        method: json['method'] as String?,
        onFail: json['onFail'] as String?,
        criteria: (json['criteria'] as List?)?.cast<String>() ?? const [],
      );

  Map<String, dynamic> toJson() => _compact({
        'id': id,
        'courseId': courseId,
        'title': title,
        'description': description,
        'sortOrder': sortOrder,
        'status': status,
        'method': method,
        'onFail': onFail,
        'criteria': criteria,
      });
}

class Course {
  final String id;
  /// 课程名
  final String title;
  /// 路由短名
  final String name;
  /// 通识 / 学科 / 领域 / 职业
  final String level;
  /// 课程介绍
  final String description;

  /// 课时不写在课程上：按 courseId 取，装载前为空
  final List<Lesson> _lessons;

  Course({
    required this.id,
    required this.title,
    required this.name,
    required this.level,
    required this.description,
    List<Lesson> lessons = const [],
  }) : _lessons = lessons;

  /// 这门课的课时，按挂载顺序
  List<Lesson> get lessons => List.unmodifiable(_lessons);

  factory Course.fromJson(Map<String, dynamic> json) => Course(
        id: _require(json, 'id'),
        title: _require(json, 'title'),
        name: _require(json, 'name'),
        level: _require(json, 'level'),
        description: _require(json, 'description'),
      );

  /// 把课时按 courseId 挂到这门课上，返回挂好的新实例
  Course attachLessons(List<Lesson> lessons) => Course(
        id: id,
        title: title,
        name: name,
        level: level,
        description: description,
        lessons: lessons.where((lesson) => lesson.courseId == id).toList(),
      );

  Map<String, dynamic> toJson() => _compact({
        'id': id,
        'title': title,
        'name': name,
        'level': level,
        'description': description,
      });
}

class Step {
  final int order;
  final String content;

  const Step({required this.order, required this.content});
  factory Step.fromJson(Map<String, dynamic> json) =>
      Step(order: _require(json, 'order'), content: _require(json, 'content'));

  Map<String, dynamic> toJson() => {'order': order, 'content': content};
}

class Choice {
  final String label;
  final String targetSceneId;

  const Choice({required this.label, required this.targetSceneId});

  factory Choice.fromJson(Map<String, dynamic> json) => Choice(
        label: _require(json, 'label'),
        targetSceneId: _require(json, 'targetSceneId'),
      );

  Map<String, dynamic> toJson() => {'label': label, 'targetSceneId': targetSceneId};
}

class Fallback {
  /// 卡住的情形（人类可读）
  final String title;
  /// 处置办法（怎么救回来）
  final String description;

  const Fallback({required this.title, required this.description});

  factory Fallback.fromJson(Map<String, dynamic> json) => Fallback(
        title: _require(json, 'title'),
        description: _require(json, 'description'),
      );

  Map<String, dynamic> toJson() => {'title': title, 'description': description};
}

class Scene {
  final String id;
  final String lessonId;
  final String? title;
  final String slug;
  /// 本段视频地址；图文场景不填，不用空字符串表示缺失
  final String? videoUrl;
  /// 场景正文（Markdown；视频场景留空）
  final String? body;
  /// 排序序号（场景顺序）
  final int? sortOrder;
  final List<Step> steps;
  /// 验证方式
  final String? verifyTip;
  /// 做不下去时的救援方案
  final Fallback? fallback;
  /// 分支选项（空数组表示终结场景；服务端契约字段始终存在）
  final List<Choice> choices;
  /// 引用的验收标准 ID 列表（每步判定）
  final List<String> criteria;

  const Scene({
    required this.id,
    required this.lessonId,
    required this.slug,
    this.videoUrl,
    this.title,
    this.body,
    this.sortOrder,
    this.steps = const [],
    this.verifyTip,
    this.fallback,
    this.choices = const [],
    this.criteria = const [],
  });

  factory Scene.fromJson(Map<String, dynamic> json) => Scene(
        id: _require(json, 'id'),
        lessonId: _require(json, 'lessonId'),
        title: json['title'],
        slug: _require(json, 'slug'),
        videoUrl: json['videoUrl'],
        body: json['body'],
        sortOrder: json['sortOrder'],
        steps: _listOf(json['steps'], Step.fromJson),
        verifyTip: json['verifyTip'],
        fallback: json['fallback'] == null
            ? null
            : Fallback.fromJson(json['fallback'] as Map<String, dynamic>),
        choices: _listOf(json['choices'], Choice.fromJson),
        criteria: (json['criteria'] as List?)?.cast<String>() ?? const [],
      );

  Map<String, dynamic> toJson() => _compact({
        'id': id,
        'lessonId': lessonId,
        'title': title,
        'slug': slug,
        'videoUrl': videoUrl,
        'body': body,
        'sortOrder': sortOrder,
        'steps': steps.map((s) => s.toJson()).toList(),
        'verifyTip': verifyTip,
        'fallback': fallback?.toJson(),
        'choices': choices.map((c) => c.toJson()).toList(),
        'criteria': criteria,
      });
}

class Criterion {
  final String id;
  final String lessonId;
  /// 所属场景；空表示课时级标准
  final String? sceneId;
  final String title;
  /// 判定规则（什么算做对）
  final String description;

  const Criterion({
    required this.id,
    required this.lessonId,
    this.sceneId,
    required this.title,
    required this.description,
  });

  factory Criterion.fromJson(Map<String, dynamic> json) => Criterion(
        id: _require(json, 'id'),
        lessonId: _require(json, 'lessonId'),
        sceneId: json['sceneId'],
        title: _require(json, 'title'),
        description: _require(json, 'description'),
      );

  Map<String, dynamic> toJson() => _compact({
        'id': id,
        'lessonId': lessonId,
        'sceneId': sceneId,
        'title': title,
        'description': description,
      });
}

/// 解析课程清单：`courses` 与 `lessons` 两张表，课时按 `courseId` 挂到课程上。
List<Course> parseCourses(Object? data) {
  if (data is! Map) {
    throw const FormatException('课程清单格式不对');
  }
  final rawCourses = data['courses'];
  final rawLessons = data['lessons'];
  if (rawCourses is! List || rawLessons is! List) {
    throw const FormatException('课程清单格式不对');
  }
  final lessons = rawLessons.map((item) {
    if (item is! Map<String, dynamic>) {
      throw const FormatException('课程清单格式不对');
    }
    return Lesson.fromJson(item);
  }).toList();
  return rawCourses.map((item) {
    if (item is! Map<String, dynamic>) {
      throw const FormatException('课程清单格式不对');
    }
    return Course.fromJson(item).attachLessons(lessons);
  }).toList();
}

/// 按 [levels] 顺序分组；空段不出现。
Map<String, List<Course>> groupByLevel(List<Course> courses) {
  final out = <String, List<Course>>{};
  for (final level in levels) {
    final group = courses.where((course) => course.level == level).toList();
    if (group.isNotEmpty) out[level] = group;
  }
  return out;
}

/// 按路由短名找课程；找不到返回 null。
Course? getCourse(List<Course> courses, String name) {
  for (final course in courses) {
    if (course.name == name) return course;
  }
  return null;
}

/// 这门课的课时，按挂载顺序。
List<Lesson> lessonsOf(Course course) => course.lessons;

/// 课时落位：嵌套目录取课时目录名，平铺课件取文件名（去掉 .html）。
String lessonSlug(String content) {
  final parts = content.split('/');
  return parts.length > 2
      ? parts[parts.length - 2]
      : parts.last.replaceFirst(RegExp(r'\.html$'), '');
}

/// 按路由里的课时 slug 找课时；找不到返回 null。
Lesson? getLesson(List<Lesson> lessons, String slug) {
  for (final lesson in lessons) {
    if (lessonSlug(lesson.content) == slug) return lesson;
  }
  return null;
}
