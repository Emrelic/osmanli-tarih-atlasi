# One-time setup so the Mac can start Claude Remote Control on this Windows PC.
# Run by the owner, in an ADMINISTRATOR PowerShell, on each PC:
#   powershell -ExecutionPolicy Bypass -File uzak_erisim_kur.ps1 -Anahtar "ssh-ed25519 AAAA... mac"
# What it does: installs OpenSSH Server, key login only, port 22 reachable ONLY from Tailscale
# addresses (100.64.0.0/10), adds the Mac's PUBLIC key. ASCII only on purpose (PowerShell 5.1).
param([Parameter(Mandatory = $true)][string]$Anahtar)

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

Write-Host "DONE. On the Mac run:  python3 arac/uyandir.py kaydet <NAME> $env:USERNAME@$($env:COMPUTERNAME.ToLower())"
if (-not (Get-ScheduledTask -TaskName 'Claude-RC-Bekci' -ErrorAction SilentlyContinue)) {
    Write-Warning 'Scheduled task Claude-RC-Bekci was NOT found on this PC; the Mac cannot start Claude until it exists.'
}
