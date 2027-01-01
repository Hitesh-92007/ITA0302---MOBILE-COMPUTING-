$ErrorActionPreference = "Stop"

$base = "C:\Users\Hitesh\.gemini\antigravity\scratch\ITA0302_Assignment_1_Hitesh_C"
$downloads = "C:\Users\Hitesh\Downloads"
$destFolder = Join-Path $downloads "ITA0302_Assignment_1_Hitesh_C"

$docxFiles = @(
    (Join-Path $base "Report\ITA0302_Assignment_1_Report_Hitesh_C.docx")
)
for ($i = 1; $i -le 12; $i++) {
    $t = ("Task{0:D2}" -f $i)
    $docxFiles += (Join-Path $base "$t\Report\ITA0302_${t}_Report.docx")
}

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0

try {
    foreach ($docx in $docxFiles) {
        $pdf = [System.IO.Path]::ChangeExtension($docx, ".pdf")
        $doc = $word.Documents.Open($docx, $false, $true)
        $doc.ExportAsFixedFormat($pdf, 17) # wdExportFormatPDF = 17
        $doc.Close($false)
        Write-Host "PDF OK: $pdf ($((Get-Item $pdf).Length) bytes)"
    }
} finally {
    $word.Quit()
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
}

# Copy the 12 task PDFs + consolidated Word & PDF directly into Downloads
for ($i = 1; $i -le 12; $i++) {
    $t = ("Task{0:D2}" -f $i)
    $pdfSrc = Join-Path $base "$t\Report\ITA0302_${t}_Report.pdf"
    Copy-Item -Path $pdfSrc -Destination (Join-Path $downloads "ITA0302_${t}_Report.pdf") -Force
}

Copy-Item -Path (Join-Path $base "Report\ITA0302_Assignment_1_Report_Hitesh_C.docx") -Destination (Join-Path $downloads "ITA0302_Assignment_1_Report_Hitesh_C.docx") -Force
Copy-Item -Path (Join-Path $base "Report\ITA0302_Assignment_1_Report_Hitesh_C.pdf") -Destination (Join-Path $downloads "ITA0302_Assignment_1_Report_Hitesh_C.pdf") -Force

# Copy full assignment folder (mirroring GitHub ASSIGNMENTS/ASSIGNMENT 1 structure) into Downloads
if (Test-Path $destFolder) { Remove-Item -Path $destFolder -Recurse -Force }
Copy-Item -Path $base -Destination $destFolder -Recurse -Force

Write-Host "=== ALL DELIVERABLES SAVED TO DOWNLOADS ==="
Get-ChildItem $downloads -Filter "ITA0302_*" | Select-Object Name, Length | Format-Table -AutoSize
