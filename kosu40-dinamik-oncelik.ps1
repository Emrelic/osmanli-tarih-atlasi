# Koşu 40 dinamik öncelik (HAVVA 19, 19 Kas 2026; EMRELİC 19 kararı). Süreç ÖLDÜRMEZ/yeniden başlatmaz; yalnız PriorityClass.
# Kural: eczane CPU düşük VE boş RAM >=4GB -> Normal; aksi -> BelowNormal; boş RAM <1.5GB iki ardışık -> Idle + ACIL.txt (RAM >=2.0GB iki ardışık -> BelowNormal'e döner).
$main = 5448
$log = 'C:\atlas-kosu40\kosu40-dinamik.log'
$acil = 'C:\atlas-kosu40\ACIL.txt'
$nc = [Environment]::ProcessorCount
$eNames = @('BotanikEczane','BotanikKasa','BotanikTarama','BotanikOtomatik','BotanikEFatura','BotanikBildirim','Medicine')
function Torunlar($id) {
  $c = Get-CimInstance Win32_Process -Filter "ParentProcessId=$id" -ErrorAction SilentlyContinue | Select-Object -ExpandProperty ProcessId
  foreach ($x in $c) { $x; Torunlar $x }
}
function EczCpu { $t = 0.0; foreach ($p in (Get-Process -Name $eNames -ErrorAction SilentlyContinue)) { $t += $p.CPU }; $t }
$d10 = 0; $y15 = 0
$mod = (Get-Process -Id $main).PriorityClass.ToString(); $dusuk = 0; $yuksek = 0; $cpuK = 0; $cpuE = 0
$son = EczCpu; $sonT = Get-Date; $n = 0
while ($true) {
  if (-not (Get-Process -Id $main -ErrorAction SilentlyContinue)) { "$(Get-Date -Format 'dd HH:mm:ss') ana surec bitti" | Add-Content $log; break }
  Start-Sleep -Seconds 15
  $now = Get-Date; $dt = ($now - $sonT).TotalSeconds; $e = EczCpu
  $ep = [math]::Round(100 * ($e - $son) / $dt / $nc, 1); $son = $e; $sonT = $now
  $bos = (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory / 1MB
  if ($bos -lt 1.5) { $dusuk++ } else { $dusuk = 0 }
  if ($bos -ge 2.0) { $yuksek++ } else { $yuksek = 0 }
  $yeni = $mod
  $mesai = ($now.DayOfWeek -ne 'Sunday') -and ($now.Hour -ge 9) -and ($now.Hour -lt 19)
  if ($bos -lt 1.0) { $d10++ } else { $d10 = 0 }
  if ($bos -ge 1.5) { $y15++ } else { $y15 = 0 }
  # 20 Kas: EMRELIC 19 karari — MESAIDE DE ayni kural (RAM>=4GB sarti yok); ek: mesaide eczane calisma kumesi <300 MB (sayfalama) -> BelowNormal
  $ecWS = (Get-Process -Name $eNames -ErrorAction SilentlyContinue | Measure-Object WS -Sum).Sum / 1MB
  if ($true) {
    # MESAI DISI: RAM esigine bakma; <1.0GB iki ardisik -> Idle+ACIL; >=1.5GB iki ardisik -> geri; eczane CPU>=%5 -> BelowNormal
    if ($d10 -ge 2) {
      if ($mod -ne 'Idle') { "ACIL $($now.ToString('dd HH:mm:ss')) mesai disi bos RAM $([math]::Round($bos,2)) GB < 1.0 iki ornek; koşu Idle" | Add-Content $acil }
      $yeni = 'Idle'
    } elseif ($mod -eq 'Idle' -and $y15 -lt 2) { $yeni = 'Idle' }
    elseif ($ep -ge 5) { $yeni = 'BelowNormal' }
    elseif ($mesai -and $ecWS -lt 300) { $yeni = 'BelowNormal'; if ($n % 4 -eq 0) { "$($now.ToString('dd HH:mm:ss')) UYARI mesai eczane calisma kumesi $([int]$ecWS) MB < 300 (sayfalama?) -> BelowNormal" | Add-Content $log } }
    else { $yeni = 'Normal' }
  }
  if ($yeni -ne $mod) { $mod = $yeni; "$($now.ToString('dd HH:mm:ss')) mod -> $mod (eczaneCPU%=$ep bosRAM=$([math]::Round($bos,2)))" | Add-Content $log }
  foreach ($id in @($main) + @(Torunlar $main)) {
    $q = Get-Process -Id $id -ErrorAction SilentlyContinue
    if ($q -and $q.PriorityClass.ToString() -ne $mod) { try { $q.PriorityClass = $mod } catch {} }
  }
  $n++
  if ($n % 20 -eq 0) { "$($now.ToString('dd HH:mm:ss')) mod=$mod eczaneCPU%=$ep bosRAM=$([math]::Round($bos,2))" | Add-Content $log }
}
