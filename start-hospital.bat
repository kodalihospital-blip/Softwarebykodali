@echo off
title Kodali Hospital Management Software — Production Launcher
color 0B

echo ===============================================================================
echo            KODALI HOSPITAL MANAGEMENT SYSTEM (TENALI)
echo       Dr. Kodali Dasaradha Babu, M.D. [RHEUM], FCR & FID (Regd: 103415)
echo ===============================================================================
echo.

:: 1. Check Node.js
if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" (
    set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
)
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is not installed or not in PATH!
    echo Please install Node.js from https://nodejs.org/ and run this again.
    pause
    exit /b 1
)

:: 2. Check if node_modules exists, install if missing
if not exist node_modules (
    echo [INFO] First time setup detected. Installing production dependencies...
    call npm install --omit=dev
    echo [OK] Dependencies installed successfully.
    echo.
)

:: 3. Set Production Environment
set NODE_ENV=production
set PORT=3000

:: 4. Get Local IPv4 Address
for /f "tokens=4" %%a in ('route print^|find " 0.0.0.0"') do (
    set LOCAL_IP=%%a
    goto :ip_found
)
:ip_found

echo [OK] System Ready for Hospital Operations!
echo.
echo -------------------------------------------------------------------------------
echo  CLINIC URLS (LOCAL COMPUTER):
echo    Main Portal:        http://localhost:3000
echo    Doctor Desk:        http://localhost:3000/#doctor
echo    Reception Desk 1:   http://localhost:3000/#reception1
echo    Reception Desk 2:   http://localhost:3000/#reception2
echo    Pharmacy Station:   http://localhost:3000/#pharmacy
echo    Sri Krishna Lab:    http://localhost:3000/#lab
echo.
if not "%LOCAL_IP%"=="" (
echo  NETWORK ACCESS (OTHER COMPUTERS / TABLETS / PHONES ON CLINIC WI-FI):
echo    Clinic Portal:      http://%LOCAL_IP%:3000
echo    Doctor Cabin:       http://%LOCAL_IP%:3000/#doctor
echo    Reception Desk:     http://%LOCAL_IP%:3000/#reception
echo    Pharmacy:           http://%LOCAL_IP%:3000/#pharmacy
echo -------------------------------------------------------------------------------
)
echo.
echo [LAUNCHING] Opening Kodali Hospital in your default browser...
start http://localhost:3000

echo [RUNNING] Starting Server... (Do not close this window while clinic is open)
echo Press Ctrl+C to stop the server at closing time.
echo.

node server.js
pause
