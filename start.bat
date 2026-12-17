@echo off
title Muzeycha - 3D Virtual Muzey
cd /d "%~dp0"
echo ========================================================
echo          Muzeycha - 3D Virtual Muzey Platformasi
echo ========================================================
echo.
echo Brauzer ochilmoqda: http://localhost:8080
echo Server ishga tushirildi...
echo.
echo Dasturni to'xtatish uchun: ushbu oynani yoping.
echo ========================================================
echo.
start http://localhost:8080
python server.py 8080
pause
