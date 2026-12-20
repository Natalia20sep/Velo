# Prepara copias para el Archivo Central. Los originales permanecen intactos.
param([string]$Ffmpeg = 'C:\Users\dlnat\AppData\Local\Overwolf\Extensions\ncfplpkmiejjaklknfnkgcpapnhkggmlcppckhcb\315.0.15\obs\bin\64bit\ffmpeg.exe')
$ErrorActionPreference = 'Stop'
$fuente = 'C:\Users\dlnat\Nat 🌙\Velo\Varios'
$destino = Join-Path (Split-Path -Parent $PSScriptRoot) 'imagenes\archivo'
New-Item -ItemType Directory -Path $destino -Force | Out-Null
$imagenes = [ordered]@{
  'carta-v' = 'Cartas\Carta V.png'
  'fabula' = 'Cartas\Fábula.png'
  'poema-l' = 'Cartas\Poema L.png'
  'reclamaciones' = 'Cartas\Carta de Reclamaciones.png'
  'alquimia-1' = 'Documentos\Libro Alquimia (1).png'
  'alquimia-2' = 'Documentos\Libro Alquimia (2).png'
  'nota-hermandad' = 'Documentos\Nota Hermandad.png'
}
foreach ($entrada in $imagenes.GetEnumerator()) {
  $archivo = Join-Path $fuente $entrada.Value
  if (-not (Test-Path -LiteralPath $archivo)) { throw "Falta la imagen de referencia: $archivo" }
  $salida = Join-Path $destino ($entrada.Key + '.jpg')
  & $Ffmpeg -v error -y -i $archivo -vf "scale='min(1600,iw)':'min(1600,ih)':force_original_aspect_ratio=decrease" -frames:v 1 -q:v 3 $salida
  if ($LASTEXITCODE -ne 0) { throw "No se pudo preparar $archivo" }
}
