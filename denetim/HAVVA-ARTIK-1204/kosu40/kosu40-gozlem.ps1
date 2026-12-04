# YALNIZ GOZLEM: loglar, hicbir sureci degistirmez. HAVVA 19, 19 Kas 2026
$log = 'C:\atlas-kosu40\kosu40-gozlem.log'
$nc = [Environment]::ProcessorCount
$prev = @{}
function Cpu($names) { $t = 0.0; foreach ($p in (Get-Process -Name $names -ErrorAction SilentlyContinue)) { $t += $p.CPU }; $t }
$sonE = Cpu @('BotanikEczane','BotanikKasa','BotanikTarama','BotanikOtomatik','BotanikEFatura','BotanikBildirim','Medicine')
$sonK = Cpu @('python')
$sonT = Get-Date
$bit = (Get-Date).AddMinutes(10)
while ((Get-Date) -lt $bit) {
  Start-Sleep -Seconds 15
  $now = Get-Date
  $dt = ($now - $sonT).TotalSeconds
  $e = Cpu @('BotanikEczane','BotanikKasa','BotanikTarama','BotanikOtomatik','BotanikEFatura','BotanikBildirim','Medicine')
  $k = Cpu @('python')
  $ep = [math]::Round(100 * ($e - $sonE) / $dt / $nc, 1)
  $kp = [math]::Round(100 * ($k - $sonK) / $dt / $nc, 1)
  $sonE = $e; $sonK = $k; $sonT = $now
  $os = Get-CimInstance Win32_OperatingSystem
  $bos = [math]::Round($os.FreePhysicalMemory / 1MB, 2)
  $eR = [int]((Get-Process -Name 'BotanikEczane','BotanikKasa','BotanikTarama','BotanikOtomatik','BotanikEFatura','BotanikBildirim','Medicine' -ErrorAction SilentlyContinue | Measure-Object WS -Sum).Sum / 1MB)
  $kR = [int]((Get-Process -Name python -ErrorAction SilentlyContinue | Measure-Object WS -Sum).Sum / 1MB)
  "$($now.ToString('HH:mm:ss')) eczaneCPU%=$ep koşuCPU%=$kp bosRAM_GB=$bos eczaneRAM_MB=$eR pythonRAM_MB=$kR" | Add-Content $log
}
"gozlem bitti" | Add-Content $log
