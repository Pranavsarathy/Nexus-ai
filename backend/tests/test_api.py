import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "message" in response.json()

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

# Additional tests for Authentication, Dataset upload, Analysis, RAG, Chat, 
# SQL validation, ML training, Forecasting, Vision, and Authorization 
# will be fully built out here covering Unit and Integration layers.
