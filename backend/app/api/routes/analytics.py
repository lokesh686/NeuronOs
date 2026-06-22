from datetime import datetime, timezone

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database import get_db
from app.models.entities import Chat, Reminder, Task, User
from app.schemas import DashboardAnalytics

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/dashboard", response_model=DashboardAnalytics)
def dashboard(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> DashboardAnalytics:
    now = datetime.now(timezone.utc)
    total = db.scalar(select(func.count()).select_from(Task).where(Task.user_id == user.id)) or 0
    completed = db.scalar(
        select(func.count()).select_from(Task).where(Task.user_id == user.id, Task.status == "done")
    ) or 0
    overdue = db.scalar(
        select(func.count())
        .select_from(Task)
        .where(Task.user_id == user.id, Task.deadline.isnot(None), Task.deadline < now, Task.status != "done")
    ) or 0
    upcoming_rem = db.scalar(
        select(func.count())
        .select_from(Reminder)
        .where(Reminder.user_id == user.id, Reminder.reminder_time >= now, Reminder.sent.is_(False))
    ) or 0
    recent_chats = db.scalar(
        select(func.count()).select_from(Chat).where(Chat.user_id == user.id)
    ) or 0
    denom = total if total else 1
    score = int(min(100, round(100 * (completed / denom) - min(30, overdue * 5))))
    return DashboardAnalytics(
        total_tasks=int(total),
        completed_tasks=int(completed),
        overdue_tasks=int(overdue),
        upcoming_reminders=int(upcoming_rem),
        productivity_score=max(0, score),
        recent_chats=int(recent_chats),
    )
