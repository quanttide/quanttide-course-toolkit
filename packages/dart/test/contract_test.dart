// 契约测试：以根 tests/ 的 Schema + Fixture 验证 Dart 模型。
import 'dart:convert';
import 'dart:io';

import 'package:test/test.dart';
import 'package:quanttide_course/quanttide_course.dart';

final fixturesDir = Directory('${Directory.current.path}/../../tests/fixtures');
final schemasDir = Directory('${Directory.current.path}/../../tests/schemas');

Map<String, dynamic> fixture(String name) =>
    jsonDecode(File('${fixturesDir.path}/$name').readAsStringSync())
        as Map<String, dynamic>;

void hasRequired(Map<String, dynamic> data, String schemaName) {
  final schema = jsonDecode(
    File('${schemasDir.path}/$schemaName.json').readAsStringSync(),
  ) as Map<String, dynamic>;
  final missing =
      ((schema['required'] as List?) ?? []).cast<String>().where((k) => !data.containsKey(k));
  expect(missing, isEmpty, reason: '$schemaName 缺少必填字段');
}

void main() {
  test('course 契约', () {
    final data = fixture('course.json');
    hasRequired(data, 'course');
    final c = Course.fromJson(data);
    expect(c.name, 'prod');
    expect(c.level, '职业');
    expect(c.title, '生产实习');
    expect(c.lessons, isEmpty);
  });

  test('lesson 契约 + round-trip', () {
    final data = fixture('lesson.json');
    hasRequired(data, 'lesson');
    final l = Lesson.fromJson(data);
    expect(l.title, '创立故事');
    expect(l.courseId, isNotEmpty);
    expect(l.content, isNotEmpty);

    // 按 courseId 挂到课程上：挂得上的留下，挂不上的不出现
    final c = Course.fromJson(fixture('course.json')).attachLessons([l]);
    expect(c.lessons.length, 1);

    // Round-trip：序列化后可再次解析，值不变
    final again = Lesson.fromJson(l.toJson());
    expect(again.title, l.title);
    expect(again.courseId, l.courseId);
    expect(again.content, l.content);
  });

  test('scene 契约', () {
    final data = fixture('scene.json');
    hasRequired(data, 'scene');
    final s = Scene.fromJson(data);
    expect(s.videoUrl?.endsWith('open.mp4'), isTrue);
    expect(s.steps.length, 1);
    expect(s.choices, isEmpty); // 空数组 = 终结场景（字段始终存在）
    expect(s.body, isNotNull);
    expect(s.sortOrder, 1);
    expect(s.fallback?.title, '编辑器打不开');

    // 图文场景不填 videoUrl：解析为空，序列化时省略字段
    final imageOnly = Scene.fromJson({
      'id': 'scen-2',
      'lessonId': 'less-1',
      'slug': 'read',
      'body': '## 阅读',
      'choices': [],
    });
    expect(imageOnly.videoUrl, isNull);
    expect(imageOnly.toJson().containsKey('videoUrl'), isFalse);
  });

  test('criterion 契约', () {
    final data = fixture('criterion.json');
    hasRequired(data, 'criterion');
    final cr = Criterion.fromJson(data);
    expect(cr.sceneId, 'scen-1');
    expect(cr.title, '会连接 Zed');

    // 无 sceneId 表示课时级标准
    final lessonLevel = const Criterion(
      id: 'cri-2',
      lessonId: 'less-1',
      title: '完成全部场景',
      description: '课时内所有场景通过',
    );
    expect(lessonLevel.sceneId, isNull);
  });
}
