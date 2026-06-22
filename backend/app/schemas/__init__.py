from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class SignupRequest(BaseModel):
    name: str = Field(min_length=1, max_length=255)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    id: UUID
    name: str
    email: str
    created_at: datetime

    model_config = {"from_attributes": True}


class TaskCreate(BaseModel):
    title: str = Field(min_length=1)
    description: str | None = None
    priority: str = "medium"
    deadline: datetime | None = None
    status: str = "todo"


class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    priority: str | None = None
    deadline: datetime | None = None
    status: str | None = None


class TaskResponse(BaseModel):
    id: UUID
    title: str
    description: str | None
    priority: str
    deadline: datetime | None
    status: str
    ai_generated: bool

    model_config = {"from_attributes": True}


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=8000)


class ChatResponse(BaseModel):
    id: UUID
    message: str
    response: str
    timestamp: datetime

    model_config = {"from_attributes": True}


class PlanRequest(BaseModel):
    goal: str = Field(min_length=1, max_length=2000)
    horizon_days: int | None = Field(default=7, ge=1, le=365)


class PlanResponse(BaseModel):
    plan_markdown: str
    suggested_tasks: list[str]


class ReminderCreate(BaseModel):
    reminder_time: datetime
    reminder_type: str = "general"
    title: str | None = None


class ReminderResponse(BaseModel):
    id: UUID
    reminder_time: datetime
    reminder_type: str
    sent: bool
    title: str | None

    model_config = {"from_attributes": True}


class DashboardAnalytics(BaseModel):
    total_tasks: int
    completed_tasks: int
    overdue_tasks: int
    upcoming_reminders: int
    productivity_score: int
    recent_chats: int
