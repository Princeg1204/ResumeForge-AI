@echo off
title ResumeForge AI - Dev Server
echo.
echo ============================================
echo   ResumeForge AI - Starting Dev Server...
echo ============================================
echo.
echo   The app will auto-open in your browser.
echo   If not, go to: http://localhost:5173
echo.
echo   Press Ctrl+C to stop the server.
echo ============================================
echo.
cd /d "%~dp0"
npm run dev
pause
