$main = 21912
function Torunlar($id) {
  $c = Get-CimInstance Win32_Process -Filter "ParentProcessId=$id" -ErrorAction SilentlyContinue | Select-Object -ExpandProperty ProcessId
  foreach ($x in $c) { $x; Torunlar $x }
}
while ($true) {
  $p = Get-Process -Id $main -ErrorAction SilentlyContinue
  if (-not $p) { "ana surec bitti $(Get-Date -Format 'dd HH:mm:ss')"; break }
  $d = Get-Date
  $mesai = ($d.DayOfWeek -ne 'Sunday') -and ($d.Hour -ge 9) -and ($d.Hour -lt 19)
  $hedef = if ($mesai) { 'BelowNormal' } else { 'Normal' }
  foreach ($id in @($main) + @(Torunlar $main)) {
    $q = Get-Process -Id $id -ErrorAction SilentlyContinue
    if ($q -and $q.PriorityClass.ToString() -ne $hedef) { $q.PriorityClass = $hedef; "$($d.ToString('dd HH:mm')) pid $id -> $hedef" }
  }
  Start-Sleep -Seconds 120
}
