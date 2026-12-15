use quanttide_course::{
    ROUTE_COURSE, ROUTE_COURSE_LESSONS, ROUTE_COURSES, ROUTE_CRITERIA, ROUTE_CRITERION,
    ROUTE_LESSON, ROUTE_LESSON_CRITERIA, ROUTE_LESSON_SCENES, ROUTE_LESSONS, ROUTE_SCENE,
    ROUTE_SCENE_CRITERIA, ROUTE_SCENES, course_lessons_path, course_path, criterion_path,
    lesson_criteria_path, lesson_path, lesson_scenes_path, scene_criteria_path, scene_path,
};

#[test]
fn routes_match_spec() {
    assert_eq!(ROUTE_COURSES, "/courses");
    assert_eq!(ROUTE_LESSONS, "/lessons");
    assert_eq!(ROUTE_SCENES, "/scenes");
    assert_eq!(ROUTE_CRITERIA, "/criteria");
    assert_eq!(ROUTE_COURSE, "/courses/{id}");
    assert_eq!(ROUTE_LESSON, "/lessons/{id}");
    assert_eq!(ROUTE_SCENE, "/scenes/{id}");
    assert_eq!(ROUTE_CRITERION, "/criteria/{id}");
    assert_eq!(ROUTE_COURSE_LESSONS, "/courses/{courseId}/lessons");
    assert_eq!(ROUTE_LESSON_SCENES, "/lessons/{lessonId}/scenes");
    assert_eq!(ROUTE_LESSON_CRITERIA, "/lessons/{lessonId}/criteria");
    assert_eq!(ROUTE_SCENE_CRITERIA, "/scenes/{sceneId}/criteria");

    assert_eq!(course_path("cour-1"), "/courses/cour-1");
    assert_eq!(lesson_path("less-1"), "/lessons/less-1");
    assert_eq!(scene_path("scen-1"), "/scenes/scen-1");
    assert_eq!(criterion_path("cri-1"), "/criteria/cri-1");
    assert_eq!(course_lessons_path("prod"), "/courses/prod/lessons");
    assert_eq!(lesson_scenes_path("less-1"), "/lessons/less-1/scenes");
    assert_eq!(lesson_criteria_path("less-1"), "/lessons/less-1/criteria");
    assert_eq!(scene_criteria_path("scen-1"), "/scenes/scen-1/criteria");
}

#[test]
fn route_templates_keep_wildcards() {
    assert!(ROUTE_COURSE_LESSONS.contains("{courseId}"));
    assert!(ROUTE_LESSON_SCENES.contains("{lessonId}"));
    assert!(ROUTE_LESSON_CRITERIA.contains("{lessonId}"));
    assert!(ROUTE_SCENE_CRITERIA.contains("{sceneId}"));
}
