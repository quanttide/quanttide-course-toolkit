package course_test

import (
	"testing"

	course "github.com/quanttide/quanttide-course-toolkit/packages/go/pkg"
)

// 清单两张表：课程自己不带课时，课时按 courseId 归位。
const catalogTree = `{
  "courses": [
    {"id": "4fe77a2f-a43f-4a46-a336-62c082eca754", "title": "生产实习", "name": "prod", "level": "职业", "description": "拿企业真实课题当毕业论文"},
    {"id": "9b3d8c55-1f2a-4d6e-9c77-0d5e1b7a2c11", "title": "大数据导论", "name": "big-data-intro", "level": "学科", "description": "大数据基础概念与行业全景"}
  ],
  "lessons": [
    {"title": "创立故事", "id": "less-1", "courseId": "4fe77a2f-a43f-4a46-a336-62c082eca754", "content": "prod/lesson1-story/index.html"},
    {"title": "立项", "courseId": "4fe77a2f-a43f-4a46-a336-62c082eca754", "content": "prod/lesson2-kickoff/index.html"},
    {"title": "阅读课时", "courseId": "9b3d8c55-1f2a-4d6e-9c77-0d5e1b7a2c11", "content": "big-data-intro/lesson1/index.html"}
  ]
}`

func TestParseCourses_AttachesLessonsByCourseID(t *testing.T) {
	courses, err := course.ParseCourses([]byte(catalogTree))
	if err != nil {
		t.Fatalf("parse: %v", err)
	}
	if len(courses) != 2 {
		t.Fatalf("课程数 = %d", len(courses))
	}
	if got := len(courses[0].Lessons()); got != 2 {
		t.Fatalf("生产实习课时数 = %d，want 2", got)
	}
	if got := courses[0].Lessons()[1].Title; got != "立项" {
		t.Fatalf("第二课 = %q", got)
	}
	if got := len(courses[1].Lessons()); got != 1 {
		t.Fatalf("大数据导论课时数 = %d，want 1", got)
	}
	// 没挂过课时的课程，属性取回空
	if got := courses[1].Lessons()[0].CourseID; got != courses[1].ID {
		t.Fatalf("课时该挂在自己的课上，实得 %q", got)
	}
}
