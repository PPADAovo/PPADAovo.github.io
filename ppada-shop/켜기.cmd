@echo off
chcp 65001 >nul
cd /d "%~dp0"
start "빠다 건축소 작업자" cmd /k node server/worker.js
start "" http://127.0.0.1:18500
node server/server.js
pause
