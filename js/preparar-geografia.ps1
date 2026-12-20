# Prepara copias ligeras de las referencias originales de Lunaterra.
param([string]$Ffmpeg = 'C:\Users\dlnat\AppData\Local\Overwolf\Extensions\ncfplpkmiejjaklknfnkgcpapnhkggmlcppckhcb\315.0.12\obs\bin\64bit\ffmpeg.exe')
$ErrorActionPreference = 'Stop'
$fuente = 'C:\Users\dlnat\Nat 🌙\Velo\Varios'
$destino = Join-Path (Split-Path -Parent $PSScriptRoot) 'imagenes\geografia'
New-Item -ItemType Directory -Path $destino -Force | Out-Null
$imagenes = [ordered]@{
  'logo-bastion' = 'Logos\Bastión Logo.png'; 'logo-origen' = 'Logos\Origen Logo.png'
  'logo-soma' = 'Logos\Soma Logo.png'; 'logo-reah' = 'Logos\Reah Logo.png'
  'ludika-1' = 'Instalaciones\Lugares\Lúdika Eventos\Lúdika Eventos (1).png'; 'ludika-2' = 'Instalaciones\Lugares\Lúdika Eventos\Lúdika Eventos (2).png'
  'raven' = 'Instalaciones\Lugares\Cafetería Raven\Cafetería Raven.png'
  'hotel-1' = 'Instalaciones\Lugares\Hotel Monteclaro\Hotel MonteClaro (1).png'; 'hotel-2' = 'Instalaciones\Lugares\Hotel Monteclaro\Hotel MonteClaro (2).png'
  'valmont' = 'Instalaciones\Casas\Casa Valmont\Casa Valmont.png'
  'syra-1' = 'Instalaciones\Casas\Casa Syra\Casa Syra (1).png'; 'syra-2' = 'Instalaciones\Casas\Casa Syra\Casa Syra (2).png'
  'elias-1' = 'Instalaciones\Casas\Casa Elías\Casa Elías.png'; 'elias-2' = 'Instalaciones\Casas\Casa Elías\casa-elias-interior.png'
  'garret-1' = 'Instalaciones\Casas\Casa Garret\Casa Garret (1).png'; 'garret-2' = 'Instalaciones\Casas\Casa Garret\Casa Garret (2).png'
  'hera' = 'Instalaciones\Casas\Casa Hera\Casa Hera.png'
  'kael-1' = 'Instalaciones\Casas\Casa Kael\Casa Kael (1).png'; 'kael-2' = 'Instalaciones\Casas\Casa Kael\Casa Kael (2).png'
  'vera-1' = 'Instalaciones\Casas\Casa Vera\Casa Vera (1).png'; 'vera-2' = 'Instalaciones\Casas\Casa Vera\Casa Vera (2).png'
  'darian-1' = 'Instalaciones\Casas\Casa Darian\Casa Darian (1).png'; 'darian-2' = 'Instalaciones\Casas\Casa Darian\Casa Darian (2).png'
  'amara-1' = 'Instalaciones\Casas\Casa Amara\Casa Amara (1).png'; 'amara-2' = 'Instalaciones\Casas\Casa Amara\Casa Amara (2).png'
  'elara-1' = 'Instalaciones\Casas\Casa Elara\Casa Elara (1).png'; 'elara-2' = 'Instalaciones\Casas\Casa Elara\Casa Elara (2).png'
  'reciclaje' = 'Instalaciones\Lugares\Planta de Reciclaje\Planta de Reciclaje.png'
  'oliveros' = 'Instalaciones\Lugares\Oliveros\Oliveros.png'
  'psiquiatrico-1' = 'Instalaciones\Lugares\Psiquiátrico\Psiquiátrico (1).png'; 'psiquiatrico-2' = 'Instalaciones\Lugares\Psiquiátrico\Psiquiátrico (2).png'
}
foreach ($entrada in $imagenes.GetEnumerator()) {
  $archivo = Join-Path $fuente $entrada.Value
  if (-not (Test-Path -LiteralPath $archivo)) { throw "Falta la imagen de referencia: $archivo" }
  $salida = Join-Path $destino ($entrada.Key + '.jpg')
  & $Ffmpeg -v error -y -i $archivo -vf "scale='min(1400,iw)':'min(1400,ih)':force_original_aspect_ratio=decrease" -frames:v 1 -q:v 3 $salida
  if ($LASTEXITCODE -ne 0) { throw "No se pudo preparar $archivo" }
}
