@echo off
echo Starting OxyWall Full-Stack Application...
echo.

echo [1/2] Starting Backend (Spring Boot + MySQL)...
start "OxyWall Backend" cmd /k "cd green-wall-backend && mvn spring-boot:run"
timeout /t 8 /nobreak >nul

echo [2/2] Starting Frontend (React + Vite)...
start "OxyWall Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo  OxyWall is starting...
echo ========================================
echo  Backend API: http://localhost:8080/api
echo  Swagger UI:  http://localhost:8080/swagger-ui.html
echo  Frontend:    http://localhost:5173
echo ========================================
echo.
echo Press any key to exit this window...
pause >nul
