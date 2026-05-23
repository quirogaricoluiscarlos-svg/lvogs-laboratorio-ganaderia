@echo off
echo ================================================
echo   LVOGS - Creando estructura del proyecto
echo   F:\LABORATIRO VIRTUAL GANADERIA 2.0\
echo ================================================
echo.

set BASE=F:\LABORATIRO VIRTUAL GANADERIA 2.0

mkdir "%BASE%\frontend\src\components\aprendiz"
mkdir "%BASE%\frontend\src\components\instructor"
mkdir "%BASE%\frontend\src\components\admin"
mkdir "%BASE%\frontend\src\components\shared"
mkdir "%BASE%\frontend\src\pages\zona1"
mkdir "%BASE%\frontend\src\pages\zona2"
mkdir "%BASE%\frontend\src\pages\zona3"
mkdir "%BASE%\frontend\src\pages\zona4"
mkdir "%BASE%\frontend\src\hooks"
mkdir "%BASE%\frontend\src\context"
mkdir "%BASE%\frontend\src\utils"
mkdir "%BASE%\frontend\src\assets\images"
mkdir "%BASE%\frontend\src\assets\icons"
mkdir "%BASE%\frontend\public"
mkdir "%BASE%\backend\src\routes"
mkdir "%BASE%\backend\src\controllers"
mkdir "%BASE%\backend\src\models"
mkdir "%BASE%\backend\src\middleware"
mkdir "%BASE%\backend\src\utils"
mkdir "%BASE%\backend\config"
mkdir "%BASE%\media\videos\zona1"
mkdir "%BASE%\media\videos\zona2"
mkdir "%BASE%\media\videos\zona3"
mkdir "%BASE%\media\videos\zona4"
mkdir "%BASE%\media\videos\transversal"
mkdir "%BASE%\media\animaciones\zona1"
mkdir "%BASE%\media\animaciones\zona2"
mkdir "%BASE%\media\animaciones\zona3"
mkdir "%BASE%\media\animaciones\zona4"
mkdir "%BASE%\media\recorridos360"
mkdir "%BASE%\media\placeholders"
mkdir "%BASE%\docs\guiones"
mkdir "%BASE%\docs\storyboards"
mkdir "%BASE%\docs\rubricas"
mkdir "%BASE%\docs\protocolos"
mkdir "%BASE%\database"
mkdir "%BASE%\scripts"

echo.
echo Copiando archivos de documentacion...
copy /Y "%~dp0..\README.md" "%BASE%\README.md"
copy /Y "%~dp0..\INVENTARIO_MEDIOS.md" "%BASE%\INVENTARIO_MEDIOS.md"
copy /Y "%~dp0..\CHECKLIST_DESARROLLO.html" "%BASE%\CHECKLIST_DESARROLLO.html"
copy /Y "%~dp0setup_windows.bat" "%BASE%\scripts\setup_windows.bat"

echo.
echo ================================================
echo   LISTO.
echo.
echo   Abre el proyecto en VSCode:
echo   code "F:\LABORATIRO VIRTUAL GANADERIA 2.0"
echo.
echo   Abre CHECKLIST_DESARROLLO.html en navegador
echo   para ver el mapa de proceso interactivo.
echo ================================================
pause
