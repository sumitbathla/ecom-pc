# Create simple placeholder icons for the extension

Add-Type -AssemblyName System.Drawing

function Create-Icon {
    param(
        [int]$Size,
        [string]$OutputPath
    )
    
    $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    
    # Fill with gradient purple background
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        [System.Drawing.Point]::new(0, 0),
        [System.Drawing.Point]::new($Size, $Size),
        [System.Drawing.Color]::FromArgb(102, 126, 234),
        [System.Drawing.Color]::FromArgb(118, 75, 162)
    )
    $graphics.FillRectangle($brush, 0, 0, $Size, $Size)
    
    # Add text "PC" for PriceCompare
    $font = New-Object System.Drawing.Font("Arial", ($Size / 3), [System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $format = New-Object System.Drawing.StringFormat
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $format.LineAlignment = [System.Drawing.StringAlignment]::Center
    
    $graphics.DrawString("PC", $font, $textBrush, ($Size / 2), ($Size / 2), $format)
    
    $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graphics.Dispose()
    $bitmap.Dispose()
    $brush.Dispose()
    $textBrush.Dispose()
}

$iconPath = Join-Path $PSScriptRoot "..\icons"
if (-not (Test-Path $iconPath)) {
    New-Item -ItemType Directory -Path $iconPath | Out-Null
}

Write-Host "Creating icon files..." -ForegroundColor Cyan

Create-Icon -Size 16 -OutputPath (Join-Path $iconPath "icon16.png")
Create-Icon -Size 48 -OutputPath (Join-Path $iconPath "icon48.png")
Create-Icon -Size 128 -OutputPath (Join-Path $iconPath "icon128.png")

Write-Host "✅ Icons created successfully!" -ForegroundColor Green
Write-Host "Location: $iconPath" -ForegroundColor Yellow

