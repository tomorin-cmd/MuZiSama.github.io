@echo off
cd /d "%~dp0"

echo.
echo  = MuZiSama site / publish to GitHub Pages =
echo.

git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
  echo  [x] This folder is not a git repository.
  echo.
  pause
  exit /b 1
)

echo ---- changes ----
git status --short
echo.

git add -A
git diff --cached --quiet
if not errorlevel 1 (
  echo  Nothing to publish. ^(no changes^)
  echo.
  pause
  exit /b 0
)

git commit -m "update site"
if errorlevel 1 (
  echo.
  echo  [x] Commit failed, read the message above.
  echo.
  pause
  exit /b 1
)

git push
if errorlevel 1 (
  echo.
  echo  [x] Push failed. Check the network, or sign in with GitHub Desktop once.
  echo.
  pause
  exit /b 1
)

echo.
echo  Done. GitHub Pages updates in about 30-60 seconds:
echo    https://tomorin-cmd.github.io/MuZiSama.github.io/
echo.
pause
