# Renders public/og-default.jpg (1200x630): the Pictoreka mark built from three demo pieces.
# The three tiles follow the logo (tall, wide, tall) and the vermilion circle is the dot.
# Current image (2026-12-05):
#   .\render.ps1 -Img1 "1 Covers & lettering\W2_05_cover_captain-marmalade.png" `
#     -Img2 "5 Sketchbook, patterns & early work\W9_04_scan_fox-studies.png" `
#     -Img3 "4 Editorial & spots\W3_07_editorial_insomnia-clocks.png" -OutJpg ..\..\public\og-default.jpg
# Needs Edge and network access for the Google fonts.
param(
  [string]$Img1, [string]$Img2, [string]$Img3,
  [string]$OutJpg
)
$src = Split-Path -Parent $MyInvocation.MyCommand.Path
$dir = Join-Path $env:TEMP "pictoreka-og"
New-Item -ItemType Directory -Force $dir | Out-Null
$base = "C:\Users\andre\Desktop\Pictoreka\demo-images\your-work\batch-2"
function To-Url($p) { "file:///" + ((Join-Path $base $p) -replace '\\', '/') }
$html = Get-Content -Raw -Encoding UTF8 (Join-Path $src "og.html")
$html = $html.Replace("IMG1", (To-Url $Img1)).Replace("IMG2", (To-Url $Img2)).Replace("IMG3", (To-Url $Img3))
$tmp = Join-Path $dir "og-render.html"
[IO.File]::WriteAllText($tmp, $html, (New-Object Text.UTF8Encoding $false))
$png = Join-Path $dir "og-render.png"
if (Test-Path $png) { Remove-Item $png }
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --allow-file-access-from-files --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=20000 --user-data-dir="$dir\edgeprof" --window-size=1200,630 --screenshot="$png" ("file:///" + ($tmp -replace '\\', '/')) 2>$null | Out-Null
$t = 0; while (-not (Test-Path $png) -and $t -lt 30) { Start-Sleep -Milliseconds 300; $t++ }
Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Image]::FromFile($png)
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 88L
if (-not [IO.Path]::IsPathRooted($OutJpg)) { $OutJpg = [IO.Path]::GetFullPath((Join-Path (Get-Location) $OutJpg)) }
$bmp.Save($OutJpg, $codec, $params)
"$($bmp.Width)x$($bmp.Height) -> $OutJpg ($((Get-Item $OutJpg).Length) bytes)"
$bmp.Dispose()
