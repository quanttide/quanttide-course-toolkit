"""课程领域模型：课程与课时，加场景与验收标准 Criterion.

课程与课时以课程清单为准（Course 凭 course_id 取 Lesson）；场景与验收标准
仍以 qtcloud-course 服务端为准。Python 属性使用 snake_case，
序列化边界经 alias 转为清单的 camelCase。
"""

from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, PrivateAttr


class _Contract(BaseModel):
    """契约基类：不可变实例 + 别名双向解析。"""

    model_config = ConfigDict(frozen=True, populate_by_name=True)


class Lesson(_Contract):
    """课时：教学内容的最小组织单元，按 course_id 认亲。"""

    title: str
    id: Optional[str] = None  # 课程服务里的课时 ID，只有结构化正文的课时才有
    course_id: str = Field(alias="courseId")  # 所属课程的 ID（库里的外键）
    content: str  # 课件路径，相对课程仓的 profile 目录


class Course(_Contract):
    """课程：课时不写在课程上，按 course_id 取（见 lessons 属性）。"""

    id: str  # UUID，跨系统认课用
    title: str  # 课程名
    name: str  # 路由短名
    level: Literal["通识", "学科", "领域", "职业"]  # 课程所属的一段
    description: str  # 课程介绍

    _lessons: list[Lesson] = PrivateAttr(default_factory=list)

    @property
    def lessons(self) -> list[Lesson]:
        """这门课的课时，按挂载顺序；装载前为空。"""
        return list(self._lessons)

    def attach_lessons(self, lessons: list[Lesson]) -> "Course":
        """把课时按 course_id 挂到这门课上，返回挂好的新实例。"""
        mine = [lesson for lesson in lessons if lesson.course_id == self.id]
        attached = self.model_copy()
        attached._lessons = mine
        return attached


class Step(_Contract):
    order: int
    content: str


class Choice(_Contract):
    label: str
    target_scene_id: str = Field(alias="targetSceneId")


class Fallback(_Contract):
    """场景做不下去时的救援方案。"""

    title: str
    description: str


class Scene(_Contract):
    id: str
    lesson_id: str = Field(alias="lessonId")
    title: Optional[str] = None
    slug: str
    video_url: str = Field(alias="videoUrl")
    # 场景正文（Markdown；视频场景留空）
    body: Optional[str] = None
    # 排序序号（场景顺序）
    sort_order: Optional[int] = Field(default=None, alias="sortOrder")
    steps: list[Step] = []
    verify_tip: Optional[str] = Field(default=None, alias="verifyTip")
    fallback: Optional[Fallback] = None
    choices: list[Choice]
    criteria: list[str] = []


class Criterion(_Contract):
    """验收标准：学习云 completion.criterion_id 直连本实体 ID。"""

    id: str
    lesson_id: str = Field(alias="lessonId")
    scene_id: Optional[str] = Field(default=None, alias="sceneId")  # 空表示课时级
    title: str
    description: str
