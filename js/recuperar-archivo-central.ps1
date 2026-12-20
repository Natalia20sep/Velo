# Prepara copias locales de imágenes identificadas para el Archivo Central.
# No modifica las referencias ni reemplaza imágenes ya existentes.
param([string]$Ffmpeg = 'C:\Users\dlnat\AppData\Local\Overwolf\Extensions\ncfplpkmiejjaklknfnkgcpapnhkggmlcppckhcb\315.0.15\obs\bin\64bit\ffmpeg.exe')
$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath $Ffmpeg)) { throw 'No se encontró ffmpeg. Indica su ruta con -Ffmpeg.' }
$fuente = 'C:\Users\dlnat\Nat 🌙\Velo\Varios'
$destino = Join-Path (Split-Path -Parent $PSScriptRoot) 'imagenes\archivo'
New-Item -ItemType Directory -Path $destino -Force | Out-Null
$imagenes = [ordered]@{
  'rec-doc-001' = 'Informes de Autopsia\Informe Autopsia 1.png'
  'rec-doc-002' = 'Informes de Autopsia\Informe Autopsia 2.png'
  'rec-doc-003' = 'Informes de Misión\Informe de misión (1).png'
  'rec-doc-004' = 'Informes de Misión\Informe de misión (2).png'
  'rec-doc-005' = 'Informes de Misión\Informe de misión (3).png'
  'rec-obj-001' = 'Objetos\Tiara.png'; 'rec-obj-002' = 'Objetos\Anillo.png'
  'rec-obj-003-1' = 'Objetos\Collar.png'; 'rec-obj-003-2' = 'Objetos\Collar Reversa.png'
  'rec-obj-004' = 'Objetos\Diario.png'; 'rec-obj-005' = 'Objetos\Frasco de Sangre.png'
  'rec-obj-006' = 'Objetos\Lágrima Roja.png'; 'rec-obj-007' = 'Objetos\Papoi.png'
  'rec-obj-008' = 'Objetos\Busca.png'; 'rec-obj-009' = 'Objetos\libro bella.png'
  'rec-obj-010' = 'Objetos\Capa.png'; 'rec-obj-011' = 'Objetos\Hidrasma.png'
  'rec-map-001' = 'Mapas\Mapa Zarek.png'; 'rec-map-002' = 'Mapas\Mapa Psiquiátrico.png'
  'rec-exp-001' = 'Documentos\Informe Origen (1).png'
  'rec-car-005-syra' = 'Cartas\Cartas Selene\1.png'; 'rec-car-005-kael' = 'Cartas\Cartas Selene\2.png'
  'rec-car-005-elias' = 'Cartas\Cartas Selene\3.png'; 'rec-car-005-vera' = 'Cartas\Cartas Selene\4.png'
  'rec-car-005-garret' = 'Cartas\Cartas Selene\5.png'
  'rec-cas-002-1' = 'Instalaciones\Casas\Casa Rural\CasaRural (1).png'
  'rec-cas-002-2' = 'Instalaciones\Casas\Casa Rural\CasaRural (2).png'
  'rec-cas-002-3' = 'Instalaciones\Casas\Casa Rural\CasaRural (3).png'
  'rec-hab-001' = 'Instalaciones\Habitaciones\Habitación Elias.png'
  'rec-hab-002' = 'Instalaciones\Habitaciones\Habitación Syra (1).png'
  'rec-hab-003' = 'Instalaciones\Habitaciones\Habitación Selene.png'
  'rec-hab-004' = 'Instalaciones\Habitaciones\Habitación Hera.png'
  'rec-hab-005' = 'Instalaciones\Habitaciones\Habitacion Bella.png'
  'rec-inv-001' = 'Invitaciones\Cumple Syra.png'; 'rec-inv-002' = 'Invitaciones\Halloween.png'
  'rec-inv-003' = 'Invitaciones\Fiesta Inauguración.png'
  'rec-rep-001' = 'Reportes\Reporte Bella.png'; 'rec-rep-002' = 'Reportes\Reporte Olgoi.png'
  'rec-rep-003' = 'Reportes\Reporte Kassian.png'
  'rec-ins-001' = 'Instalaciones\Bastión\Cafetería.png'; 'rec-ins-002' = 'Instalaciones\Bastión\CPD.png'
  'rec-ins-003' = 'Instalaciones\Despachos\Despacho Hera.png'; 'rec-ins-004' = 'Instalaciones\Despachos\Despacho Selene.png'
  'rec-ins-005' = 'Instalaciones\Bastión\Jardín.png'; 'rec-ins-006' = 'Instalaciones\Bastión\Laboratorio.png'
  'rec-ins-007' = 'Instalaciones\Bastión\Observatorio.png'
  'rec-ins-008-1' = 'Instalaciones\Bastión\Sala de Alquimia (1).png'; 'rec-ins-008-2' = 'Instalaciones\Bastión\Sala de Alquimia (2).png'
  'rec-ins-009' = 'Instalaciones\Bastión\Sala de Entrenamiento.png'; 'rec-ins-010' = 'Instalaciones\Bastión\Sala de Juntas.png'
  'rec-ins-011' = 'Instalaciones\Despachos\Despacho Elías.png'; 'rec-ins-012' = 'Instalaciones\Despachos\Despacho Syra.png'
  'rec-ins-013' = 'Instalaciones\Despachos\Despacho Lysara.png'; 'rec-ins-014' = 'Instalaciones\Despachos\Despacho Garret.png'
  'rec-ins-017' = 'Instalaciones\Despachos\Despacho Simone.png'
  'rec-ene-001' = 'Enemigos\Cultista.png'; 'rec-ene-002' = 'Enemigos\Elemental de Arena.png'
  'rec-ene-003' = 'Enemigos\Hydra de Arena.png'; 'rec-ene-004' = 'Enemigos\Oscuridad.png'
  'rec-ene-005' = '..\Personajes\ThalZyra\ThalZyra (2).png'
}
$creadas = 0
foreach ($entrada in $imagenes.GetEnumerator()) {
  $archivo = Join-Path $fuente $entrada.Value
  if (-not (Test-Path -LiteralPath $archivo)) { throw "No se encuentra la referencia: $archivo" }
  $salida = Join-Path $destino ($entrada.Key + '.jpg')
  if (Test-Path -LiteralPath $salida) { continue }
  & $Ffmpeg -v error -n -i $archivo -vf "scale='min(2200,iw)':'min(2200,ih)':force_original_aspect_ratio=decrease" -frames:v 1 -q:v 2 $salida
  if ($LASTEXITCODE -ne 0) { throw "No se pudo preparar $archivo" }
  $creadas++
}
"Copias nuevas preparadas: $creadas"
