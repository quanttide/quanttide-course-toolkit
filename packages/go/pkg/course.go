// Package course 提供课程领域模型。
//
// 课程与课时以课程清单为准（Course 凭 courseId 取 Lesson），
// 场景与验收标准仍以 qtcloud-course 服务端为准；
// JSON 标签与清单、服务端字段一一对应，供各应用与工具复用。
package course

import "encoding/json"

// Course 是课程，教学单元。
//
// 课时不写在课程上：库里 lessons 表带 course_id，课程这边按外键取（见 Lessons）。
type Course struct {
	// ID 是课程的 UUID，跨系统认课用，与路由短名分开。
	ID string `json:"id"`
	// Title 是课程名，卡片标题与课程页页眉用。
	Title string `json:"title"`
	// Name 是路由短名，站内地址 /courses/<name>。
	Name string `json:"name"`
	// Level 是课程所属的一段：通识 / 学科 / 领域 / 职业。
	Level string `json:"level"`
	// Description 是课程介绍。
	Description string `json:"description"`
	// Online 是课堂货架上架开关：true 才下发到课堂。
	Online bool `json:"online"`

	// lessons 由装载时按 courseId 挂上来，不进 JSON：一份数据只活在一处。
	lessons []Lesson
}

// Lessons 是这门课的课时，按上课顺序；装载前为空。
func (c *Course) Lessons() []Lesson { return c.lessons }

// AttachLessons 把课时按 courseId 挂到这门课上，顺序照传入的顺序。
func (c *Course) AttachLessons(lessons []Lesson) {
	c.lessons = nil
	for _, lesson := range lessons {
		if lesson.CourseID == c.ID {
			c.lessons = append(c.lessons, lesson)
		}
	}
}

// Lesson 是课时，教学内容的最小组织单元。归属课程，按 courseId 认亲。
type Lesson struct {
	// Title 是课时标题，课程页列表与课时页页眉用。
	Title string `json:"title"`
	// ID 是课程服务里的课时 ID；只有结构化正文的课时才有。
	ID string `json:"id,omitempty"`
	// CourseID 是所属课程的 ID（库里的外键）。
	CourseID string `json:"courseId"`
	// Content 是课件路径，相对课程仓的 profile 目录。
	Content string `json:"content"`
	// Status 是课时上架开关：draft（默认，未上架）/ published（上架）。
	Status string `json:"status,omitempty"`
}

// 课时上架状态取值。
const (
	LessonStatusDraft     = "draft"
	LessonStatusPublished = "published"
)

// Levels 是四段的先后顺序：清单里只写每门课属于哪一段，页面按这个顺序铺开。
var Levels = []string{"通识", "学科", "领域", "职业"}

// ParseCourses 解析一份课程清单：courses 与 lessons 两张表，课时按 courseId 挂到课程上。
func ParseCourses(data []byte) ([]*Course, error) {
	var raw struct {
		Courses []*Course `json:"courses"`
		Lessons []Lesson  `json:"lessons"`
	}
	if err := json.Unmarshal(data, &raw); err != nil {
		return nil, err
	}
	for _, item := range raw.Courses {
		item.AttachLessons(raw.Lessons)
	}
	return raw.Courses, nil
}

// Scene 是课时里的一段内容，互动课时的基本单元。
//
// 两种填充同构：视频站点填 VideoURL + Steps，图文站点填 Body；
// 两种都会给 VerifyTip（怎么确认做完）与 Fallback（做不下去怎么救）。
type Scene struct {
	ID        string    `json:"id"`
	LessonID  string    `json:"lessonId"`        // 所属课时
	Title     string    `json:"title,omitempty"` // 场景标题
	Slug      string    `json:"slug"`
	VideoURL  string    `json:"videoUrl,omitempty"`  // 本段视频地址（图文场景不填，不用空字符串）
	Body      string    `json:"body,omitempty"`      // 场景正文（Markdown；视频场景留空）
	Steps     []Step    `json:"steps,omitempty"`     // 操作步骤列表
	VerifyTip string    `json:"verifyTip,omitempty"` // 验证方式
	Fallback  *Fallback `json:"fallback,omitempty"`  // 做不下去时的救援方案
	Choices   []Choice  `json:"choices"`             // 分支选项（空数组表示终结）
	SortOrder int       `json:"sortOrder,omitempty"` // 排序序号（场景顺序）
	// Criteria 引用本场景完成的验收标准 ID（Criterion.id；每步判定——与课时级同构，
	// 课时总验收 = 场景全过 + 跨场景约束）。
	Criteria []string `json:"criteria,omitempty"`
}

// Criterion 是验收标准：课程研发阶段定义，跨领域对接的原子单元。
// 单一事实源在课程域；学习云完成记录的 criterion_id 直指本实体 ID，
// 不设本地副本或映射表。
type Criterion struct {
	ID          string `json:"id"`
	LessonID    string `json:"lessonId"`          // 所属课时
	SceneID     string `json:"sceneId,omitempty"` // 所属场景（场景级验收标准；空表示课时级）
	Title       string `json:"title"`             // 标准名称（人类可读，用于展示与检索）
	Description string `json:"description"`       // 判定规则（什么算做对）
}

// Fallback 是场景做不下去时的救援方案：什么情况、怎么救。
type Fallback struct {
	Title       string `json:"title"`       // 卡住的情形（人类可读）
	Description string `json:"description"` // 处置办法（怎么救回来）
}

// Step 是场景内的操作步骤。
type Step struct {
	Order   int    `json:"order"`
	Content string `json:"content"`
}

// Choice 是场景内的分支选项，用户选择后跳转到目标场景。
type Choice struct {
	Label         string `json:"label"`
	TargetSceneID string `json:"targetSceneId"`
}

// ParseLesson 从服务端 /courses/{id}/lessons 响应解析课时列表。
func ParseLessons(data []byte) ([]*Lesson, error) {
	var out []*Lesson
	if err := json.Unmarshal(data, &out); err != nil {
		return nil, err
	}
	return out, nil
}
