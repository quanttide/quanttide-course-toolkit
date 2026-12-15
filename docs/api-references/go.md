# Go API 参考

Go 模块 `github.com/quanttide/quanttide-course-toolkit/packages/go`，包名 `course`，导入路径 `github.com/quanttide/quanttide-course-toolkit/packages/go/pkg`。当前版本 `go/v0.1.0`（工具链别名标签 `packages/go/v0.1.0`；`Scene.videoUrl` 可选与 `criteria` ID 语义的未发布修正见包内 `CHANGELOG.md`）。

本包是课程云 Go 绑定，只承载**课程云**事实源模型：课程 `Course`、课时 `Lesson`、场景 `Scene`、验收标准 `Criterion`。学习云（班级、报名、学员进度）、众包（任务）与课堂展示投影不在本包范围。

```bash
go get github.com/quanttide/quanttide-course-toolkit/packages/go@v0.1.0
```

## 领域边界

| 归属 | 实体 | 说明 |
|------|------|------|
| 课程云 | `Course`、`Lesson`、`Scene`、`Criterion` | 本包全部内容 |
| 学习云 | 班级、报名、学员任务进度与提交 | 不在本包 |
| 众包（crowd） | 任务定义与任务进度 | 不在本包 |
| qtclass-provider | 课堂展示投影、示例、聚合 `/content` | 不在本包；qtclass 复用课程云类型与模型 |

通过 [quanttide-course-toolkit](https://github.com/quanttide/quanttide-course-toolkit) 的 Go 模块发布；消费方按 `go get <module>@<version>` 拉取。

## 导出总览

模型（JSON 标签与课程清单 / 服务端 API 字段一一对应）：

- `Course`、`Lesson`、`Scene`、`Criterion`、`Step`、`Choice`、`Fallback`

变量 / 常量：

- `Levels`
- `RouteCourses`、`RouteLessons`、`RouteScenes`、`RouteCriteria`
- `RouteCourse`、`RouteLesson`、`RouteScene`、`RouteCriterion`
- `RouteCourseLessons`、`RouteLessonScenes`、`RouteLessonCriteria`、`RouteSceneCriteria`

函数：

- `ParseCourses`、`ParseLessons`
- `CoursePath`、`LessonPath`、`ScenePath`、`CriterionPath`
- `CourseLessonsPath`、`LessonScenesPath`、`LessonCriteriaPath`、`SceneCriteriaPath`

## 模型

Go 用零值表示缺失：字符串为空、切片为 `nil`、指针为 `nil`；带 `omitempty` 的字段在序列化时省略零值。

### 课程

```go
type Course struct {
    ID          string `json:"id"`          // 课程 UUID，跨系统认课用
    Title       string `json:"title"`       // 课程名
    Name        string `json:"name"`        // 路由短名（课程键），与显示名分开
    Level       string `json:"level"`       // 通识 / 学科 / 领域 / 职业
    Description string `json:"description"` // 课程介绍

    // lessons 由装载时按 courseId 挂上来，不进 JSON：一份数据只活在一处。
    lessons []Lesson
}

func (c *Course) Lessons() []Lesson
func (c *Course) AttachLessons(lessons []Lesson)
```

课时不写在课程 JSON 上：`AttachLessons` 按 `Lesson.CourseID == Course.ID` 挂载，顺序照传入顺序，并清掉原有挂载；`Lessons()` 返回当前挂载的课时。

### 课时

```go
type Lesson struct {
    Title    string `json:"title"`            // 课时标题
    ID       string `json:"id,omitempty"`     // 课程服务里的课时 ID；只有结构化正文的课时才有
    CourseID string `json:"courseId"`         // 所属课程 ID（库里的外键）
    Content  string `json:"content"`          // 课件路径，相对课程仓的 profile 目录
}
```

`Lesson` 是课程清单里的课时条目；课程服务返回的课时内容（`LessonContent`）在 TypeScript / Dart 包中单独建模，本包通过 `ParseLessons` 解析课时列表。

### 场景

```go
type Scene struct {
    ID        string    `json:"id"`
    LessonID  string    `json:"lessonId"`          // 所属课时
    Title     string    `json:"title,omitempty"`   // 场景标题
    Slug      string    `json:"slug"`
    VideoURL  string    `json:"videoUrl,omitempty"` // 本段视频地址（图文场景不填，不用空字符串）
    Body      string    `json:"body,omitempty"`     // 场景正文（Markdown；视频场景留空）
    Steps     []Step    `json:"steps,omitempty"`    // 操作步骤列表
    VerifyTip string    `json:"verifyTip,omitempty"` // 验证方式
    Fallback  *Fallback `json:"fallback,omitempty"`  // 做不下去时的救援方案
    Choices   []Choice  `json:"choices"`             // 分支选项（空数组表示终结）
    SortOrder int       `json:"sortOrder,omitempty"` // 排序序号（场景顺序）
    Criteria  []string  `json:"criteria,omitempty"`  // 引用 Criterion 实体 ID，不是文本摘要
}
```

### 验收标准

```go
type Criterion struct {
    ID          string `json:"id"`
    LessonID    string `json:"lessonId"`           // 所属课时
    SceneID     string `json:"sceneId,omitempty"`  // 所属场景（场景级验收标准；空表示课时级）
    Title       string `json:"title"`              // 标准名称
    Description string `json:"description"`        // 判定规则（什么算做对）
}
```

### 辅助结构

```go
type Fallback struct {
    Title       string `json:"title"`       // 卡住的情形
    Description string `json:"description"` // 处置办法
}

type Step struct {
    Order   int    `json:"order"`
    Content string `json:"content"`
}

type Choice struct {
    Label         string `json:"label"`
    TargetSceneID string `json:"targetSceneId"`
}
```

## 变量

| 符号 | 值 | 说明 |
|------|----|------|
| `Levels` | `[]string{"通识", "学科", "领域", "职业"}` | 课程四段的先后顺序 |

## 函数

### 课程清单与课时

| 函数 | 签名 | 说明 |
|------|------|------|
| `ParseCourses` | `func ParseCourses(data []byte) ([]*Course, error)` | 解析 `{"courses":[...],"lessons":[...]}` 两张表，课时按 `courseId` 挂到课程上；`lessons` 不进课程 JSON |
| `ParseLessons` | `func ParseLessons(data []byte) ([]*Lesson, error)` | 解析服务端 `/courses/{id}/lessons` 响应的课时数组 |

两个函数都直接走 `encoding/json`：畸形的 JSON 或类型不符返回 `json.Unmarshal` 的错误；**不做额外字段校验**——缺少 `courses` / `lessons` 时按零值得到空切片，不单独报错。

### API 路由

路由模板是 qtcloud-course 服务端路由表的唯一事实源；路径构造函数用 `strings.ReplaceAll` 替换 `{参数}` 段，不做 URL 编码：

```go
const (
    RouteCourses  = "/courses"
    RouteLessons  = "/lessons"
    RouteScenes   = "/scenes"
    RouteCriteria = "/criteria"

    RouteCourse    = "/courses/{id}"
    RouteLesson    = "/lessons/{id}"
    RouteScene     = "/scenes/{id}"
    RouteCriterion = "/criteria/{id}"

    RouteCourseLessons  = "/courses/{courseId}/lessons"
    RouteLessonScenes   = "/lessons/{lessonId}/scenes"
    RouteLessonCriteria = "/lessons/{lessonId}/criteria"
    RouteSceneCriteria  = "/scenes/{sceneId}/criteria"
)

func CoursePath(id string) string
func LessonPath(id string) string
func ScenePath(id string) string
func CriterionPath(id string) string
func CourseLessonsPath(courseID string) string
func LessonScenesPath(lessonID string) string
func LessonCriteriaPath(lessonID string) string
func SceneCriteriaPath(sceneID string) string
```

| 构造函数 | 示例输出 |
|----------|----------|
| `CoursePath("cour-1")` | `/courses/cour-1` |
| `LessonPath("less-1")` | `/lessons/less-1` |
| `ScenePath("scen-1")` | `/scenes/scen-1` |
| `CriterionPath("cri-1")` | `/criteria/cri-1` |
| `CourseLessonsPath("prod")` | `/courses/prod/lessons` |
| `LessonScenesPath("less-1")` | `/lessons/less-1/scenes` |
| `LessonCriteriaPath("less-1")` | `/lessons/less-1/criteria` |
| `SceneCriteriaPath("scen-1")` | `/scenes/scen-1/criteria` |

## 失败语义与空值约定

- 可选字段缺失用 `omitempty` 省略或零值表示；`Scene.videoUrl` 为可选示例（图文场景不填，不用空字符串表达缺失）。
- `Scene.Choices` 契约字段始终存在（空数组表示终结场景）。
- 场景/课时的 `Criteria` 只存 `Criterion` 实体 ID，不存文本摘要；Criterion 实体由课程服务返回。
- `ParseCourses` / `ParseLessons` 返回 `encoding/json` 错误；不做 Schema 必填字段校验，也不校验课程/课时归属关系。
- 路径构造函数不做转义：传进参数的值应已按路由规则编码。

## 典型流程

```go
import (
    "encoding/json"

    course "github.com/quanttide/quanttide-course-toolkit/packages/go/pkg"
)

courses, err := course.ParseCourses(rawCatalog)
if err != nil {
    // 处理 JSON 解析错误
}
for _, c := range courses {
    lessons := c.Lessons()
    _ = lessons
}

lessons, err := course.ParseLessons(rawLessons)
path := course.LessonScenesPath("less-1")
```

## 版本与发布

Go 子目录模块使用双标签制：主标签 `go/vX.Y.Z` 挂 GitHub Release，同一 commit 追加工具链别名标签 `packages/go/X.Y.Z`（`go get` 解析需要）。

当前 `go/v0.1.0`；`packages/go/v0.1.0` 为同 commit 别名标签。契约测试与路由测试在 `packages/go/pkg` 内，以根 `tests/schemas` 与 `tests/fixtures` 为正本。
