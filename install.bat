@echo off
echo ==================================================
echo NEXUS-AI: Installation Script
echo ==================================================

echo [1/3] Creating Python Virtual Environment...
python -m venv venv

echo [2/3] Installing Backend Dependencies (This may take several minutes)...
call venv\Scripts\activate
pip install -r backend\requirements.txt

echo [3/3] Installing Frontend React Dependencies...
cd frontend
npm install
cd ..

echo ==================================================
echo Installation Complete! 
echo You can now run 'run_backend.bat' and 'run_frontend.bat'.
echo ==================================================
pause
