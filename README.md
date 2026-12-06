# NEXUS-AI: Autonomous Multimodal Intelligence Platform

## Project Overview
NEXUS-AI is an advanced, enterprise-grade AI platform built as a comprehensive solution for data intelligence. It securely integrates Generative AI, RAG, Machine Learning, Computer Vision, and specialized multi-agent orchestration into a single, unified workspace.

## Features
- **Data Analytics & AutoML:** Automated EDA, feature engineering, and no-code ML training.
- **Document Intelligence (RAG):** Context-aware querying of PDF, DOCX, and TXT files with strict source citations.
- **Specialized AI Agents:** Multi-agent routing via a Supervisor to handle SQL, Research, and Vision.
- **Predictive & Forecasting Engines:** Time-series forecasting and anomaly detection (Z-score/Isolation Forest).
- **Natural Language to SQL:** Secure, read-only translation of natural language into analytical queries.
- **Explainable AI (XAI):** Transparent decision mapping using feature importance and SHAP values.

## Architecture
NEXUS-AI utilizes a decoupled, modern enterprise architecture:
- **Frontend:** React, Vite, TypeScript, Tailwind CSS, Zustand, Recharts.
- **Backend:** Python, FastAPI, SQLAlchemy, Alembic, Pydantic.
- **Databases:** PostgreSQL (Relational), Redis (Caching/Celery), Chroma/pgvector (Embeddings).
- **AI/ML Layer:** LangChain, Scikit-Learn, XGBoost, PyTorch, Transformers, OpenCV, YOLO.

## Installation & Environment Setup
1. Clone the repository.
2. Copy `.env.example` to `.env` and fill in your API keys and database credentials.
3. **Backend:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   alembic upgrade head
   ```
4. **Frontend:**
   ```bash
   cd frontend
   npm install
   ```

## Running Locally
- Start the Backend: `uvicorn app.main:app --reload`
- Start the Frontend: `npm run dev`
- API documentation is available at `http://localhost:8000/docs`.

## Docker Setup
*(Coming in Phase 1)*
Use `docker-compose up --build` to launch the entire stack including Postgres, Redis, backend, and frontend containers.

## Example Workflows
1. **Sales Analysis:** Upload `sales.csv` -> System auto-generates charts -> Ask "What drove revenue last quarter?" -> Data Agent answers.
2. **Policy Query:** Upload `HR_Policy.pdf` -> Ask "What is the refund policy?" -> RAG Agent answers with page citations.

## Security
- Strict Role-Based Access Control (RBAC) via JWT.
- Prompt injection defenses strictly segregating System Rules from untrusted User/Document data.
- Read-only SQL validation blocking all mutating operations.

## Testing & Deployment
- Comprehensive test coverage via `pytest` for the backend APIs.
- *(CI/CD & Deployment guides coming in Phase 12)*
