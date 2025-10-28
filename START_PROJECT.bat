@echo off
cls
echo ========================================
echo   ARCHGREEN PROJECT STARTUP
echo ========================================
echo.

REM Kill any existing Node processes
echo [1/5] Cleaning up old processes...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo Done!
echo.

REM Check MongoDB
echo [2/5] Checking MongoDB...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% neq 0 (
    echo MongoDB not running. Starting...
    net start MongoDB
    if %errorlevel% neq 0 (
        echo WARNING: Could not start MongoDB!
        echo Please start MongoDB manually.
        pause
    )
    timeout /t 3 /nobreak >nul
) else (
    echo MongoDB is running!
)
echo.

REM Clear React cache
echo [3/5] Clearing React cache...
if exist node_modules\.cache (
    rmdir /s /q node_modules\.cache >nul 2>&1
    echo Cache cleared!
) else (
    echo No cache to clear.
)
echo.

REM Start Backend
echo [4/5] Starting Backend Server (Port 5001)...
start "ArchGreen Backend" cmd /k "cd server && echo Starting backend... && npm start"
echo Backend starting...
timeout /t 5 /nobreak >nul
echo.

REM Start Frontend
echo [5/5] Starting Frontend (Port 3001)...
start "ArchGreen Frontend" cmd /k "echo Starting frontend... && npm start"
echo Frontend starting...
echo.

echo ========================================
echo   STARTUP COMPLETE!
echo ========================================
echo.
echo Backend:  http://localhost:5001
echo Frontend: http://localhost:3001
echo.
echo Wait 30-60 seconds for both servers to start.
echo Then open: http://localhost:3001
echo.
echo Both servers are running in separate windows.
echo Close those windows to stop the servers.
echo.
pause
