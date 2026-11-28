$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

if (-not $env:JAVA_HOME) {
    $jdkCandidate = Get-ChildItem "$env:LOCALAPPDATA\Android\jdk" -Directory -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($jdkCandidate) {
        $env:JAVA_HOME = $jdkCandidate.FullName
    }
}

if (-not $env:ANDROID_HOME) {
    $sdkCandidate = "$env:LOCALAPPDATA\Android\Sdk"
    if (Test-Path $sdkCandidate) {
        $env:ANDROID_HOME = $sdkCandidate
    }
}

if ($env:JAVA_HOME) {
    $env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
}
if ($env:ANDROID_HOME) {
    $env:PATH = "$env:ANDROID_HOME\platform-tools;$env:PATH"
}

Write-Host "[1/4] Building web assets..."
npm.cmd run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[2/4] Syncing Capacitor Android project..."
npx.cmd cap sync android
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[3/4] Compiling Android APK..."
Push-Location "$projectRoot\android"
try {
    .\gradlew.bat assembleDebug
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}

$sourceApk = "$projectRoot\android\app\build\outputs\apk\debug\app-debug.apk"
$outputApk = "$projectRoot\PoultryMitra-AI.apk"
Copy-Item -Path $sourceApk -Destination $outputApk -Force

Write-Host "[4/4] APK generated successfully:"
Get-Item $outputApk | Select-Object FullName, Length, LastWriteTime
