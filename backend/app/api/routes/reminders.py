from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database import get_db
from app.models.entities import Reminder, User
from app.schemas import ReminderCreate, ReminderResponse

router = APIRouter(prefix="/reminders", tags=["reminders"])


@router.get("", response_model=list[ReminderResponse])
def list_reminders(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> list[Reminder]:
    return (
        db.query(Reminder)
        .filter(Reminder.user_id == user.id)
        .order_by(Reminder.reminder_time.asc())
        .all()
    )


@router.post("", response_model=ReminderResponse, status_code=status.HTTP_201_CREATED)
def create_reminder(
    body: ReminderCreate, user: User = Depends(get_current_user), db: Session = Depends(get_db)
) -> Reminder:
    r = Reminder(
        user_id=user.id,
        reminder_time=body.reminder_time,
        reminder_type=body.reminder_type,
        title=body.title,
    )
    db.add(r)
    db.commit()
    db.refresh(r)
    return r


@router.delete("/{reminder_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reminder(
    reminder_id: UUID, user: User = Depends(get_current_user), db: Session = Depends(get_db)
) -> None:
    row = db.get(Reminder, reminder_id)
    if row is None or row.user_id != user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reminder not found")
    db.delete(row)
    db.commit()
