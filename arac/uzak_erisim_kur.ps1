# One-time setup so the Mac can open a Claude coordinator session on this Windows PC.
# Run by the owner, in an ADMINISTRATOR PowerShell, on each PC, from inside the atlas repo:
#   powershell -ExecutionPolicy Bypass -File arac\uzak_erisim_kur.ps1 -Ad KASA -Anahtar "ssh-ed25519 AAAA... mac"
# For another project add:  -Proje eczasist -Depo C:\path\to\project
# What it does: installs OpenSSH Server, key login only, port 22 reachable ONLY from Tailscale
# addresses (100.64.0.0/10), adds the Mac's PUBLIC key, and registers the scheduled task
# Koordinator-<Proje> (no trigger; runs only while this user is logged on).
# ASCII only on purpose (PowerShell 5.1).
param(
    [Parameter(Mandatory = $true)][ValidateSet('KASA', 'HAVVA', 'UMIT', 'EMRELIC', 'LAB')][string]$Ad,
    [Parameter(Mandatory = $true)][string]$Anahtar,
    [ValidatePattern('^[A-Za-z0-9_-]+$')][string]$Proje = 'atlas',
    [string]$Depo = ''
)

$ErrorActionPreference = 'Stop'
$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { throw 'Run this in an administrator PowerShell.' }
if ($Anahtar -notmatch '^ssh-(ed25519|rsa) ') { throw 'Give the PUBLIC key line (starts with ssh-ed25519).' }

$cap = Get-WindowsCapability -Online -Name 'OpenSSH.Server*'
if ($cap.State -ne 'Installed') { Add-WindowsCapability -Online -Name $cap.Name | Out-Null }
Set-Service -Name sshd -StartupType Automatic
Start-Service sshd

# Account is in Administrators, so sshd reads this file.
$dosya = "$env:ProgramData\ssh\administrators_authorized_keys"
if (-not (Test-Path $dosya) -or -not (Select-String -Path $dosya -SimpleMatch $Anahtar -Quiet)) {
    Add-Content -Path $dosya -Value $Anahtar -Encoding ascii
}
icacls $dosya /inheritance:r /grant '*S-1-5-32-544:F' '*S-1-5-18:F' | Out-Null

$conf = "$env:ProgramData\ssh\sshd_config"
$metin = Get-Content $conf
if ($metin -notcontains 'PasswordAuthentication no') {
    Copy-Item $conf "$conf.yedek" -Force
    Set-Content -Path $conf -Value (@('PasswordAuthentication no') + $metin) -Encoding ascii
}

Get-NetFirewallRule -Name 'OpenSSH-Server-In-TCP' -ErrorAction SilentlyContinue | Disable-NetFirewallRule
if (-not (Get-NetFirewallRule -Name 'Atlas-SSH-Tailscale' -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -Name 'Atlas-SSH-Tailscale' -DisplayName 'SSH (Tailscale only)' -Direction Inbound `
        -Protocol TCP -LocalPort 22 -RemoteAddress '100.64.0.0/10' -Action Allow | Out-Null
}
Restart-Service sshd

$kaynak = Split-Path $PSScriptRoot -Parent
if (-not $Depo) { $Depo = $kaynak }
$yer = Join-Path $HOME '.claude\koordinator'
New-Item -ItemType Directory -Force -Path $yer | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'koordinator_ac.ps1') $yer -Force
$arg = '-NoExit -ExecutionPolicy Bypass -File "{0}" -Ad {1} -Depo "{2}" -Kaynak "{3}"' -f `
    (Join-Path $yer 'koordinator_ac.ps1'), $Ad, $Depo, $kaynak
$eylem = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $arg
$kim = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive
$ayar = New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -ExecutionTimeLimit ([TimeSpan]::Zero) `
    -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName "Koordinator-$Proje" -Action $eylem -Principal $kim -Settings $ayar -Force | Out-Null

if (-not (Get-Command claude -ErrorAction SilentlyContinue)) { Write-Warning 'claude CLI not found in PATH on this PC.' }
Write-Host "DONE. On the Mac run:  python3 arac/uyandir.py kaydet $Ad $env:USERNAME@$($env:COMPUTERNAME.ToLower())"
Write-Host "Open claude once by hand in $Depo (accept folder trust, check /login) before the first remote start."
