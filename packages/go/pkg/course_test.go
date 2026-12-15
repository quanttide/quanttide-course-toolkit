package course_test

import (
	"encoding/json"
	"strings"
	"testing"

	course "github.com/quanttide/quanttide-course-toolkit/packages/go/pkg"
)

// 课程标本：与课程清单 courses.json 同构；课时不在课程上。
const courseTree = `{
  "id": "4fe77a2f-a43f-4a46-a336-62c082eca754",
  "title": "生产实习",
  "name": "prod",
  "level": "职业",
  "description": "拿企业真实课题当毕业论文"
}`

const lessonTree = `[
  {
    "title": "创立故事",
    "id": "less-1",
    "courseId": "4fe77a2f-a43f-4a46-a336-62c082eca754",
    "content": "prod/lesson1-story/index.html"
  },
  {
    "title": "立项",
    "courseId": "4fe77a2f-a43f-4a46-a336-62c082eca754",
    "content": "prod/lesson2-kickoff/index.html"
  }
]`

const sceneTree = `[
  {
    "id": "scen-1",
    "lessonId": "less-1",
    "title": "开场",
    "slug": "open",
    "videoUrl": "https://example.com/open.mp4",
    "steps": [{"order": 1, "content": "启动 Zed"}],
    "verifyTip": "确认 Zed 已启动",
    "choices": [],
    "criteria": ["cri-1"]
  }
]`

const criterionTree = `[
  {"id": "cri-1", "lessonId": "less-1", "sceneId": "scen-1", "title": "会连接 Zed", "description": "Zed 启动且可编辑文件"},
  {"id": "cri-2", "lessonId": "less-1", "title": "完成全部场景", "description": "课时内所有场景通过"}
]`

// TestCourse_UnmarshalJSON 字段与课程清单对齐；课时不在课程的 JSON 里。
func TestCourse_UnmarshalJSON(t *testing.T) {
	var c course.Course
	if err := json.Unmarshal([]byte(courseTree), &c); err != nil {
		t.Fatalf("unmarshal: %v", err)
	}
	if c.Name != "prod" || c.Level != "职业" || c.Title != "生产实习" {
		t.Fatalf("unexpected course: %+v", c)
	}
	raw, err := json.Marshal(c)
	if err != nil {
		t.Fatalf("marshal: %v", err)
	}
	if strings.Contains(string(raw), "lessons") {
		t.Fatalf("课时不该写进课程的 JSON：%s", raw)
	}
}

func TestLesson_ParseAndBack(t *testing.T) {
	lessons, err := course.ParseLessons([]byte(lessonTree))
	if err != nil {
		t.Fatalf("parse: %v", err)
	}
	if len(lessons) != 2 || lessons[0].Title != "创立故事" || lessons[1].CourseID == "" {
		t.Fatalf("unexpected lessons: %+v", lessons)
	}
	// 没有课时 ID 的课不输出 id（omitempty）
	raw, err := json.Marshal(lessons[1])
	if err != nil {
		t.Fatalf("marshal: %v", err)
	}
	if strings.Contains(string(raw), `"id"`) {
		t.Fatalf("没有 ID 的课时不该输出 id：%s", raw)
	}
}

func TestScene_UnmarshalJSON(t *testing.T) {
	scenes := []*course.Scene{}
	if err := json.Unmarshal([]byte(sceneTree), &scenes); err != nil {
		t.Fatalf("unmarshal: %v", err)
	}
	s := scenes[0]
	if s.VideoURL == "" || len(s.Steps) != 1 || s.VerifyTip == "" {
		t.Fatalf("unexpected scene: %+v", s)
	}
	if s.Criteria[0] != "cri-1" {
		t.Fatalf("criteria = %v", s.Criteria)
	}
}

// TestScene_OptionalVideoURL 图文场景不带 videoUrl，反序列化正常（不用空字符串表达缺失）。
func TestScene_OptionalVideoURL(t *testing.T) {
	var s course.Scene
	if err := json.Unmarshal([]byte(`{"id":"s1","lessonId":"l1","slug":"read","body":"正文","choices":[]}`), &s); err != nil {
		t.Fatalf("unmarshal: %v", err)
	}
	if s.VideoURL != "" || s.Body == "" {
		t.Fatalf("scene = %+v", s)
	}
}

// TestCriterion_SceneID_Optional 场景级标准带 sceneId，课时级为空——单一事实源直连语义。
func TestCriterion_SceneID_Optional(t *testing.T) {
	cs := []*course.Criterion{}
	if err := json.Unmarshal([]byte(criterionTree), &cs); err != nil {
		t.Fatalf("unmarshal: %v", err)
	}
	if cs[0].SceneID != "scen-1" {
		t.Fatalf("scene-level criterion sceneId = %q", cs[0].SceneID)
	}
	if cs[1].SceneID != "" {
		t.Fatalf("lesson-level criterion sceneId should be empty, got %q", cs[1].SceneID)
	}
}
