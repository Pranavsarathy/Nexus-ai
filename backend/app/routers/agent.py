from fastapi import APIRouter
from pydantic import BaseModel
import os
import time
import requests
from .database_stats import get_app_snapshot

router = APIRouter(prefix="/agent", tags=["AI Status Agent"])

GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL = "llama-3.1-8b-instant"


class AgentQuery(BaseModel):
    question: str = "Give me a quick summary of the application condition and data."
    current_route: str = "/dashboard"


@router.get("/snapshot")
def get_snapshot():
    """Return live application condition and data metrics."""
    return get_app_snapshot()


@router.post("/status")
def ask_status_agent(req: AgentQuery):
    """Query the Groq-powered AI agent about application condition and data."""
    start = time.time()
    snapshot = get_app_snapshot()

    system_prompt = (
        "You are NEXUS-AI Live Status Agent, embedded in the bottom-right corner of the NEXUS-AI platform. "
        "Your job is to concisely report the current condition, health, and data metrics of the application. "
        "Keep answers crisp (2-4 sentences or short bullet points). "
        f"Current user page: {req.current_route}\n"
        f"Live Application Snapshot:\n"
        f"- System Status: {snapshot['system_status']}\n"
        f"- Backend API: {snapshot['backend_api']} | Database: {snapshot['database']}\n"
        f"- Registered Users: {snapshot['registered_users']}\n"
        f"- Datasets: {snapshot['datasets']} | Documents (RAG): {snapshot['documents']}\n"
        f"- ML Models: {snapshot['ml_models']} ({snapshot['deployed_models']} deployed, best accuracy {snapshot['best_accuracy']}%)\n"
        f"- Anomalies: {snapshot['anomalies']} ({snapshot['critical_anomalies']} critical)\n"
        f"- Active Modules: Dashboard, AI Chat, Vision & Wafer Studio, ML Studio, NL->SQL, Forecasting, Anomalies, Documents."
    )

    try:
        resp = requests.post(
            GROQ_URL,
            headers={
                "Authorization": f"Bearer {GROQ_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "model": GROQ_MODEL,
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": req.question},
                ],
                "temperature": 0.3,
                "max_tokens": 250,
            },
            timeout=8,
        )
        resp.raise_for_status()
        data = resp.json()
        reply = data["choices"][0]["message"]["content"].strip()
        latency_ms = int((time.time() - start) * 1000)
        return {
            "reply": reply,
            "model": GROQ_MODEL,
            "provider": "Groq",
            "latency_ms": latency_ms,
            "snapshot": snapshot,
        }
    except Exception:
        latency_ms = int((time.time() - start) * 1000)
        fallback = (
            f"System is **{snapshot['system_status']}** (API: {snapshot['backend_api']}, DB: {snapshot['database']}). "
            f"Currently tracking **{snapshot['datasets']} datasets**, **{snapshot['documents']} RAG documents**, "
            f"**{snapshot['ml_models']} ML models** ({snapshot['deployed_models']} deployed), and "
            f"**{snapshot['anomalies']} anomalies** ({snapshot['critical_anomalies']} critical)."
        )
        return {
            "reply": fallback,
            "model": "local-fallback",
            "provider": "NEXUS-AI",
            "latency_ms": latency_ms,
            "snapshot": snapshot,
        }
