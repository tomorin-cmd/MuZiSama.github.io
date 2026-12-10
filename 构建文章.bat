@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo  = MuZiSama site / build articles =
echo.

where py >nul 2>nul
if not errorlevel 1 (
  py tools\build_articles.py
  goto done
)

where python >nul 2>nul
if not errorlevel 1 (
  python tools\build_articles.py
  goto done
)

echo  [x] Python not found.
echo      Install Python 3 from https://www.python.org/downloads/
echo      and tick "Add python.exe to PATH", then run this file again.
echo.

:done
echo.
pause
