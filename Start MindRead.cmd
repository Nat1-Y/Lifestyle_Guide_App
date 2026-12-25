@echo off
title MindRead
cd /d "%~dp0"
where node >nul 2>nul || (echo Please install Node.js from https://nodejs.org & pause & exit /b 1)
if not exist node_modules call npm install || (pause & exit /b 1)
call npm run build || (pause & exit /b 1)
echo.
echo MindRead is opening in your browser. Close this window when you are done.
call npm run preview -- --open
if errorlevel 1 (echo MindRead may already be running: http://localhost:5173 & pause)
