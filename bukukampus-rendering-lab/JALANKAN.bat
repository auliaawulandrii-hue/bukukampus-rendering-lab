@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Instal Node.js terlebih dahulu. & pause & exit /b 1)
call npm ci || (echo Instalasi gagal. Periksa koneksi internet. & pause & exit /b 1)
call npm run build || (echo Build gagal. & pause & exit /b 1)
echo Buka http://localhost:3000 di Chrome Incognito.
call npm start
pause
