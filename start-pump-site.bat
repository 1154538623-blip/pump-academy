@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python not found - you can open index.html directly instead.
  pause
  exit /b
)
start "" http://127.0.0.1:8766/
python serve.py
