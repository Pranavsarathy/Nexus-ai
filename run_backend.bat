@echo off
cd /d "C:\Users\Asus\OneDrive\Documents\Desktop\nexus AI chip 1"
echo ==================================================
echo  NEXUS-AI: Starting Backend Server
echo ==================================================
echo  API Docs: http://localhost:8000/docs
echo ==================================================
uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
pause
