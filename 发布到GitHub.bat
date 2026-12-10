@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==============================
echo   MuZiSama 站点发布到 GitHub
echo ==============================
echo.
echo ---- 改动 ----
git status --short
echo.

git add -A
git diff --cached --quiet
if %errorlevel%==0 (
  echo 没有改动，不用发布。
  echo.
  pause
  exit /b 0
)

git commit -m "update site"
if errorlevel 1 (
  echo.
  echo 提交失败，看看上面的报错。
  pause
  exit /b 1
)

git push
if errorlevel 1 (
  echo.
  echo 推送失败：检查网络，或者用 GitHub Desktop 推一次。
  pause
  exit /b 1
)

echo.
echo 已推送。GitHub Pages 大约 30~60 秒后更新：
echo   https://tomorin-cmd.github.io/MuZiSama.github.io/
echo.
pause
