@echo off
echo ========================================
echo   Tournament App - Deployment Script
echo ========================================
echo.
echo Your app is built and ready in the 'dist' folder!
echo.
echo Choose a deployment method:
echo.
echo 1. Start local preview server (recommended to test first)
echo 2. Deploy to Surge.sh (requires email)
echo 3. Deploy to Vercel (requires login)
echo 4. Deploy to Netlify (requires login)
echo 5. Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo.
    echo Starting local preview server...
    echo Open http://localhost:3000 in your browser
    echo Press Ctrl+C to stop the server
    echo.
    npx serve dist -p 3000
)

if "%choice%"=="2" (
    echo.
    echo Deploying to Surge.sh...
    echo You'll need to create a free account if you don't have one
    echo.
    cd dist
    surge
)

if "%choice%"=="3" (
    echo.
    echo Deploying to Vercel...
    echo You'll need to login to Vercel
    echo.
    vercel --prod
)

if "%choice%"=="4" (
    echo.
    echo Deploying to Netlify...
    echo You'll need to login to Netlify
    echo.
    netlify deploy --prod --dir=dist
)

if "%choice%"=="5" (
    echo Goodbye!
    exit
)

pause
