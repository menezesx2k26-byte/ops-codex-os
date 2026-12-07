[CmdletBinding()]
param([string]$VendorRoot = (Join-Path $HOME ".agents/vendor"))
$ErrorActionPreference = "Stop"
$Url = "https://github.com/Ixe1/ui-from-image.git"
$Pin = "87ebe2e9b99ae22ae76deaa2a20aae66b43adb63"
$Destination = Join-Path $VendorRoot "ui-from-image-$Pin"
$Required = @(
    "AGENTS.md.template",
    "README.md",
    "SKILL.md",
    "agents/openai.yaml",
    "examples/concept-source.png",
    "examples/implementation-full-page.png",
    "references/asset-prompts.md",
    "references/visual-qa.md",
    "scripts/compare_screenshots.py"
)
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "UI_FROM_IMAGE_GIT_REQUIRED" }
New-Item -ItemType Directory -Force -Path $VendorRoot | Out-Null
if (-not (Test-Path -LiteralPath $Destination)) {
    git clone --no-checkout -- $Url $Destination | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "UI_FROM_IMAGE_CLONE_FAILED" }
    git -C $Destination checkout --detach $Pin | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "UI_FROM_IMAGE_PIN_FAILED" }
}
if (-not (Test-Path -LiteralPath (Join-Path $Destination ".git") -PathType Container)) {
    throw "UI_FROM_IMAGE_DESTINATION_NOT_GIT"
}
$Origin = git -C $Destination remote get-url origin
if ($LASTEXITCODE -ne 0 -or $Origin -cne $Url) { throw "UI_FROM_IMAGE_ORIGIN_MISMATCH" }
$Head = git -C $Destination rev-parse HEAD
if ($LASTEXITCODE -ne 0 -or $Head -cne $Pin) { throw "UI_FROM_IMAGE_HEAD_MISMATCH" }
$Dirty = git -C $Destination status --porcelain --untracked-files=all
if ($LASTEXITCODE -ne 0 -or $Dirty) { throw "UI_FROM_IMAGE_DIRTY_CHECKOUT" }
$Tracked = @(git -C $Destination ls-tree -r --name-only HEAD)
if ($LASTEXITCODE -ne 0 -or $Tracked.Count -ne $Required.Count) { throw "UI_FROM_IMAGE_TREE_MISMATCH" }
foreach ($File in $Required) {
    if ($Tracked -cnotcontains $File -or -not (Test-Path -LiteralPath (Join-Path $Destination $File) -PathType Leaf)) {
        throw "UI_FROM_IMAGE_MISSING_FILE: $File"
    }
}
Write-Output (Resolve-Path -LiteralPath $Destination).Path
