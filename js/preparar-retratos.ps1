# Crea copias pequeñas para tarjetas sin modificar los retratos originales.
# Ejecutar desde cualquier carpeta. Requiere Windows y System.Drawing.
Add-Type -AssemblyName System.Drawing
$raiz = Split-Path -Parent $PSScriptRoot
$origen = Join-Path $raiz 'imagenes\foto_perfil'
$destino = Join-Path $raiz 'imagenes\retratos-ligeros'
New-Item -ItemType Directory -Path $destino -Force | Out-Null
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$parametros = [System.Drawing.Imaging.EncoderParameters]::new(1)
$parametros.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]82)
try {
    Get-ChildItem -LiteralPath $origen -Filter '*.png' -File | ForEach-Object {
        $salida = Join-Path $destino ($_.BaseName + '.jpg')
        $imagen = [System.Drawing.Image]::FromFile($_.FullName)
        try {
            $escala = [Math]::Min([double]1, 600.0 / [Math]::Max($imagen.Width, $imagen.Height))
            $ancho = [Math]::Max(1, [int][Math]::Round($imagen.Width * $escala))
            $alto = [Math]::Max(1, [int][Math]::Round($imagen.Height * $escala))
            $copia = [System.Drawing.Bitmap]::new($ancho, $alto)
            try {
                $grafico = [System.Drawing.Graphics]::FromImage($copia)
                try {
                    $grafico.Clear([System.Drawing.Color]::FromArgb(11, 11, 17))
                    $grafico.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                    $grafico.DrawImage($imagen, 0, 0, $ancho, $alto)
                } finally { $grafico.Dispose() }
                $copia.Save($salida, $codec, $parametros)
            } finally { $copia.Dispose() }
        } finally { $imagen.Dispose() }
    }
} finally { $parametros.Dispose() }
