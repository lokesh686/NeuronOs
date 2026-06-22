import json
from typing import Any

import httpx

from app.config import settings


async def openai_chat(messages: list[dict[str, str]], model: str = "gpt-4o-mini") -> str:
    if not settings.openai_api_key:
        return (
            "NeuronOS is running without OPENAI_API_KEY. "
            "Add it to your backend `.env` to enable live AI responses."
        )
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {settings.openai_api_key}",
        "Content-Type": "application/json",
    }
    payload: dict[str, Any] = {
        "model": model,
        "messages": messages,
        "temperature": 0.6,
    }
    async with httpx.AsyncClient(timeout=60.0) as client:
        r = await client.post(url, headers=headers, json=payload)
        r.raise_for_status()
        data = r.json()
    return data["choices"][0]["message"]["content"].strip()


def heuristic_plan(goal: str, horizon_days: int) -> tuple[str, list[str]]:
    md = f"""## Plan for the next {horizon_days} days

**Goal:** {goal}

### Focus blocks
- **Days 1–2:** Clarify outcomes, list unknowns, set one measurable milestone.
- **Mid-window:** Execute deep work in 90-minute blocks with short breaks.
- **Final days:** Review progress, tighten scope, ship the smallest valuable increment.

### Daily rhythm
- Morning: pick top 3 tasks.
- Midday: one uninterrupted focus block.
- Evening: 10-minute review and prep tomorrow's first task.

_This is a local fallback plan. Set `OPENAI_API_KEY` for AI-personalized planning._
"""
    tasks = [
        f"Define success criteria for: {goal[:80]}",
        "Block calendar for 3 deep-work sessions this week",
        "List blockers and one mitigation for each",
        "Ship one small deliverable before the horizon ends",
    ]
    return md, tasks


async def ai_plan(goal: str, horizon_days: int) -> tuple[str, list[str]]:
    if not settings.openai_api_key:
        return heuristic_plan(goal, horizon_days)
    system = (
        "You are NeuronOS Planner. Return JSON only with keys "
        '`plan_markdown` (string, markdown) and `suggested_tasks` (array of short strings).'
    )
    user = f"Goal: {goal}\nHorizon: {horizon_days} days"
    messages = [{"role": "system", "content": system}, {"role": "user", "content": user}]
    raw = await openai_chat(messages, model="gpt-4o-mini")
    try:
        parsed = json.loads(raw)
        return str(parsed["plan_markdown"]), list(parsed["suggested_tasks"])
    except (json.JSONDecodeError, KeyError, TypeError):
        return raw, []
