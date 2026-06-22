from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database import get_db
from app.models.entities import Chat, Task, User
from app.schemas import ChatRequest, ChatResponse, PlanRequest, PlanResponse
from app.services.ai_service import ai_plan, openai_chat

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/chat", response_model=ChatResponse)
async def chat(
    body: ChatRequest, user: User = Depends(get_current_user), db: Session = Depends(get_db)
) -> Chat:
    system = (
        "You are NeuronOS, an AI productivity copilot. Be concise, actionable, and friendly. "
        "Prefer bullet lists and clear next steps."
    )
    reply = await openai_chat(
        [
            {"role": "system", "content": system},
            {"role": "user", "content": body.message},
        ]
    )
    row = Chat(user_id=user.id, message=body.message, response=reply)
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.post("/plan", response_model=PlanResponse)
async def plan(body: PlanRequest, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    horizon = body.horizon_days or 7
    md, suggested = await ai_plan(body.goal, horizon)
    if suggested:
        for title in suggested[:8]:
            db.add(
                Task(
                    user_id=user.id,
                    title=title[:500],
                    description=None,
                    priority="medium",
                    deadline=None,
                    status="todo",
                    ai_generated=True,
                )
            )
        db.commit()
    return PlanResponse(plan_markdown=md, suggested_tasks=suggested)


@router.post("/summarize")
async def summarize_stub():
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Document summarization ships with the RAG module (Phase 2).",
    )
