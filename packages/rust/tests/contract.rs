use quanttide_course::{
    Course, Criterion, Lesson, LessonContent, Scene, get_course, get_lesson, group_by_level,
    lesson_slug, lessons_of, parse_courses,
};
use serde_json::Value;

const COURSE: &str = include_str!("../../../tests/fixtures/course.json");
const LESSON: &str = include_str!("../../../tests/fixtures/lesson.json");
const SCENE: &str = include_str!("../../../tests/fixtures/scene.json");
const CRITERION: &str = include_str!("../../../tests/fixtures/criterion.json");

#[test]
fn course_contract_round_trip() {
    let course: Course = serde_json::from_str(COURSE).unwrap();
    assert_eq!(course.name, "prod");
    assert_eq!(course.level, "职业");
    assert_eq!(course.title, "生产实习");
    assert!(course.lessons().is_empty());

    let value: Value = serde_json::to_value(&course).unwrap();
    assert!(value.get("lessons").is_none());
    let again: Course = serde_json::from_value(value).unwrap();
    assert_eq!(again, course);
}

#[test]
fn lesson_contract_round_trip() {
    let lesson: Lesson = serde_json::from_str(LESSON).unwrap();
    assert_eq!(lesson.title, "创立故事");
    assert!(lesson.id.is_some());
    assert!(!lesson.course_id.is_empty());
    assert!(!lesson.content.is_empty());

    let value: Value = serde_json::to_value(&lesson).unwrap();
    let again: Lesson = serde_json::from_value(value).unwrap();
    assert_eq!(again, lesson);

    let mut course: Course = serde_json::from_str(COURSE).unwrap();
    course.attach_lessons(std::slice::from_ref(&lesson));
    assert_eq!(course.lessons().len(), 1);
}

#[test]
fn lesson_content_contract_round_trip() {
    let mut content = LessonContent {
        id: "less-1".into(),
        course_id: "4fe77a2f-a43f-4a46-a336-62c082eca754".into(),
        title: "创立故事".into(),
        description: Some("课时描述".into()),
        sort_order: Some(2),
        status: Some("published".into()),
        method: Some("real-world".into()),
        on_fail: Some("按救援重做".into()),
        criteria: vec!["cri-1".into()],
    };
    let value: Value = serde_json::to_value(&content).unwrap();
    assert_eq!(value["courseId"], "4fe77a2f-a43f-4a46-a336-62c082eca754");
    assert_eq!(value["onFail"], "按救援重做");
    let again: LessonContent = serde_json::from_value(value).unwrap();
    assert_eq!(again, content);

    content.description = None;
    let value: Value = serde_json::to_value(&content).unwrap();
    assert!(value.get("description").is_none());
}

#[test]
fn scene_contract_round_trip() {
    let scene: Scene = serde_json::from_str(SCENE).unwrap();
    assert!(scene.video_url.is_some());
    assert_eq!(scene.steps.len(), 1);
    assert!(scene.choices.is_empty());
    assert!(scene.body.is_some());
    assert_eq!(scene.sort_order, Some(1));
    assert_eq!(scene.fallback.as_ref().unwrap().title, "编辑器打不开");

    let value: Value = serde_json::to_value(&scene).unwrap();
    let again: Scene = serde_json::from_value(value).unwrap();
    assert_eq!(again, scene);

    // 图文场景不填 videoUrl：解析为 None，序列化时省略字段
    let image_only: Scene = serde_json::from_value(serde_json::json!({
        "id": "scen-2",
        "lessonId": "less-1",
        "slug": "read",
        "body": "## 阅读",
        "choices": []
    }))
    .unwrap();
    assert!(image_only.video_url.is_none());
    let value: Value = serde_json::to_value(&image_only).unwrap();
    assert!(value.get("videoUrl").is_none());
}

#[test]
fn criterion_contract_round_trip() {
    let criterion: Criterion = serde_json::from_str(CRITERION).unwrap();
    assert_eq!(criterion.scene_id.as_deref(), Some("scen-1"));
    assert_eq!(criterion.title, "会连接 Zed");

    let value: Value = serde_json::to_value(&criterion).unwrap();
    let again: Criterion = serde_json::from_value(value).unwrap();
    assert_eq!(again, criterion);

    let lesson_level: Criterion = serde_json::from_str(
        r#"{"id":"cri-2","lessonId":"less-1","title":"完成全部场景","description":"课时内所有场景通过"}"#,
    )
    .unwrap();
    assert!(lesson_level.scene_id.is_none());
}

#[test]
fn catalog_parse_group_and_lookup() {
    let list = format!(r#"{{"courses":[{COURSE}],"lessons":[{LESSON}]}}"#);
    let courses = parse_courses(&list).unwrap();
    assert_eq!(courses.len(), 1);
    assert_eq!(courses[0].name, "prod");
    assert_eq!(lessons_of(&courses[0]).len(), 1);

    let other = r#"{"id":"other","title":"其他","name":"other","level":"通识","description":""}"#;
    let list = format!(r#"{{"courses":[{other},{COURSE}],"lessons":[{LESSON}]}}"#);
    let courses = parse_courses(&list).unwrap();
    let groups = group_by_level(&courses);
    assert_eq!(groups.len(), 2);
    assert_eq!(groups[0].level, "通识");
    assert_eq!(groups[1].level, "职业");

    let course = get_course(&courses, "prod").unwrap();
    assert_eq!(course.title, "生产实习");
    assert!(get_course(&courses, "missing").is_none());

    let lessons = lessons_of(course);
    assert_eq!(
        get_lesson(lessons, "lesson1-story").unwrap().title,
        "创立故事"
    );
    assert!(get_lesson(lessons, "missing").is_none());
    assert_eq!(
        lesson_slug("prod/lesson1-story/index.html"),
        "lesson1-story"
    );
    assert_eq!(lesson_slug("vibe-working/hello-world.html"), "hello-world");
}

#[test]
fn catalog_parse_rejects_bad_input() {
    assert!(parse_courses("not json").is_err());
    assert!(parse_courses(r#"{"courses":[]}"#).is_err());
    assert!(parse_courses(r#"{"lessons":[]}"#).is_err());
}
