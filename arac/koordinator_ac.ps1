# Opens a visible Claude Code coordinator session with Remote Control on, on this Windows PC.
# Started by the scheduled task Koordinator-<project> (see uzak_erisim_kur.ps1). ASCII only.
param(
    [Parameter(Mandatory = $true)][ValidateSet('KASA', 'HAVVA', 'UMIT', 'EMRELIC', 'LAB')][string]$Ad,
    [Parameter(Mandatory = $true)][string]$Depo,   # project folder the session works in
    [Parameter(Mandatory = $true)][string]$Kaynak  # atlas repo: where the /devir skill comes from
)
# 'Continue' on purpose: in PowerShell 5.1 a redirected git stderr line would abort under 'Stop'.
$ErrorActionPreference = 'Continue'

# Refresh the user-level /devir skill. cmd redirect keeps the UTF-8 bytes unchanged.
$hedef = Join-Path $HOME '.claude\skills\devir'
New-Item -ItemType Directory -Force -Path $hedef | Out-Null
# Only the two refs needed: fetching every branch took about 29 minutes on the slowest PC.
Write-Host 'Updating the /devir skill...'
git -C $Kaynak fetch --quiet --no-tags origin main
git -C $Kaynak fetch --quiet --no-tags origin worktree-devir-skill
foreach ($cift in @(@('.claude/skills/devir/SKILL.md', 'SKILL.md'), @('arac/devir.py', 'devir.py'))) {
    foreach ($ref in 'origin/main', 'origin/worktree-devir-skill') {
        git -C $Kaynak cat-file -e "${ref}:$($cift[0])" 2>$null
        if ($LASTEXITCODE -eq 0) {
            cmd /c "git -C `"$Kaynak`" show ${ref}:$($cift[0]) > `"$(Join-Path $hedef $cift[1])`""
            break
        }
    }
}

$aylar = 'OCAK', 'SUBAT', 'MART', 'NISAN', 'MAYIS', 'HAZIRAN', 'TEMMUZ', 'AGUSTOS', 'EYLUL', 'EKIM', 'KASIM', 'ARALIK'
$oturum = '{0} {1} {2}' -f $Ad, (Get-Date).Day, $aylar[(Get-Date).Month - 1]
Set-Location $Depo
claude --remote-control $oturum "/devir makine $Ad"
