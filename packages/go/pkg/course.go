// Package course 提供课程领域模型。
//
// 模型以 qtcloud-course 服务端的最新实现为准（课程树三级结构
// Course → Lesson → Scene，加 Criterion 验收标准），
// JSON 标签与服务端 API 字段一一对应，供各应用与工具复用。
package course

import "encoding/json"

// Course 是课程，教学单元。学员端目录直接展示课程。
type Course struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Slug        string `json:"slug"`
	Description string `json:"description,omitempty"`
	Status      string `json:"status,omitempty"`    // "draft" / "published"
	SortOrder   int    `json:"sortOrder,omitempty"` // 排序序号（目录阶梯顺序）
}

// Lesson 是课时，教学内容的最小组织单元。归属课程。
type Lesson struct {
	ID           string `json:"id"`
	CourseID     string `json:"courseId"` // 所属课程
	Title        string `json:"title"`
	Slug         string `json:"slug"`
	Description  string `json:"description,omitempty"`
	Duration     int    `json:"duration,omitempty"`     // 课时时长（分钟），默认45
	SortOrder    int    `json:"sortOrder,omitempty"`    // 排序序号（课时顺序）
	Status       string `json:"status,omitempty"`       // "draft" / "published"
	StartSceneID string `json:"startSceneId,omitempty"` // 入口场景 ID
	// Method 课时总验收的判定方式（如 real-world / automated）。
	Method string `json:"method,omitempty"`
	// OnFail 课时总验收未通过时的处置：回到哪一步、重做什么。
	OnFail string `json:"onFail,omitempty"`
	// Criteria 引用课时总验收标准（场景全过 + 跨场景约束，如安全/合规）。
	Criteria []string `json:"criteria,omitempty"`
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
	VideoURL  string    `json:"videoUrl"`            // 本段视频地址（图文场景为空）
	Body      string    `json:"body,omitempty"`      // 场景正文（Markdown；视频场景留空）
	Steps     []Step    `json:"steps,omitempty"`     // 操作步骤列表
	VerifyTip string    `json:"verifyTip,omitempty"` // 验证方式
	Fallback  *Fallback `json:"fallback,omitempty"`  // 做不下去时的救援方案
	Choices   []Choice  `json:"choices"`             // 分支选项（空数组表示终结）
	SortOrder int       `json:"sortOrder,omitempty"` // 排序序号（场景顺序）
	// Criteria 引用本场景完成的验收标准（每步判定——与课时级同构，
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
