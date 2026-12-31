@echo off
cd /d "%~dp0"
echo Checking for changes...
git status -s
echo.
set /p msg="Enter commit note (or press Enter for date/time): "
if "%msg%"=="" set msg=Update %date% %time%
git add .
git commit -m "%msg%"
git push
echo.
echo Done! Press any key to close.
pause >nul
