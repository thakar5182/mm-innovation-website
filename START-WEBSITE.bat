@echo off
title M&M Innovation Website V1.1.4
cd /d "%~dp0"

echo.
echo  M&M Innovation Website V1.1.4
echo  Starting at http://localhost:8080
echo.

where py >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:8080"
  py -m http.server 8080
  goto :end
)

where python >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:8080"
  python -m http.server 8080
  goto :end
)

echo Python was not found. Opening index.html directly instead.
start "" "%~dp0index.html"
pause

:end
