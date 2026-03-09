@echo off
set BASEDIR=%~dp0

echo Starting backend...
start cmd /k "cd /d %BASEDIR%Backend && python manage.py runserver"

echo Starting frontend...
start cmd /k "cd /d %BASEDIR%Frontend/chart-app && npm start"

echo Done!