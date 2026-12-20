# Prepara dos tamaños JPEG y conserva los originales de imagenes/galeria.
# Indicar una instalación de ffmpeg mediante -Ffmpeg si está en otra ruta.
param([string]$Ffmpeg = 'C:\Users\dlnat\AppData\Local\Overwolf\Extensions\ncfplpkmiejjaklknfnkgcpapnhkggmlcppckhcb\315.0.12\obs\bin\64bit\ffmpeg.exe')
$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath $Ffmpeg)) { throw 'No se encontró ffmpeg. Indica su ruta con -Ffmpeg.' }
$raiz = Split-Path -Parent $PSScriptRoot
$origen = Join-Path $raiz 'imagenes\galeria'
$miniaturas = Join-Path $origen 'miniaturas'
$ampliadas = Join-Path $origen 'ampliadas'
New-Item -ItemType Directory -Path $miniaturas, $ampliadas -Force | Out-Null
Get-ChildItem -LiteralPath $origen -Filter '*.png' -File | ForEach-Object {
    $nombre = $_.BaseName + '.jpg'
    foreach ($version in @(@{ Carpeta = $miniaturas; Tamano = 600; Calidad = 4 }, @{ Carpeta = $ampliadas; Tamano = 1600; Calidad = 3 })) {
        $salida = Join-Path $version.Carpeta $nombre
        $filtro = "scale='min($($version.Tamano),iw)':'min($($version.Tamano),ih)':force_original_aspect_ratio=decrease"
        & $Ffmpeg -v error -y -i $_.FullName -vf $filtro -frames:v 1 -q:v $version.Calidad $salida
        if ($LASTEXITCODE -ne 0) { throw "No se pudo convertir $($_.Name)." }
    }
}
