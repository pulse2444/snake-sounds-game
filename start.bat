@echo off
setlocal
set "PORT=8765"
if not "%~1"=="" set "PORT=%~1"
set "URL=http://localhost:%PORT%"

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is required to run Sammy's Snake Sounds.
  echo Install it from https://nodejs.org/ and try again.
  pause
  exit /b 1
)

powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri '%URL%' -TimeoutSec 1; exit 0 } catch { exit 1 }" >nul 2>&1
if errorlevel 1 (
  start "Sammy's Snake Sounds Server" /min cmd /c "set PORT=%PORT% && node ""%~dp0server.mjs"""
  powershell -NoProfile -Command "for ($i=0; $i -lt 25; $i++) { try { Invoke-WebRequest -UseBasicParsing -Uri '%URL%' -TimeoutSec 1 | Out-Null; break } catch { Start-Sleep -Milliseconds 200 } }" >nul 2>&1
)

start "" "%URL%"
endlocal
