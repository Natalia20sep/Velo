# Vincula las imágenes ligeras verificadas a las rutas antiguas de geografía.
$archivo = Join-Path (Split-Path -Parent $PSScriptRoot) 'mundo\geografia\geografia.html'
$html = [IO.File]::ReadAllText($archivo)
$rutas = @{
 'ludika-eventos-01.jpeg'='ludika-1'; 'ludika-eventos-02.jpeg'='ludika-2'; 'cafeteria-raven.jpeg'='raven'
 'hotel-monteclaro-01.jpeg'='hotel-1'; 'hotel-monteclaro-02.jpeg'='hotel-2'; 'casa-valmont.webp'='valmont'
 'casa-syra-01.jpeg'='syra-1'; 'casa-syra-02.jpeg'='syra-2'; 'Casa Elías.png'='elias-1'; 'casa-elias-interior.png'='elias-2'
 'casa garret.png'='garret-1'; 'casa-garret-interior.png'='garret-2'; 'casa-hera.webp'='hera'
 'casa-kael-01.jpeg'='kael-1'; 'casa-kael-02.jpeg'='kael-2'; 'casa-vera-01.jpeg'='vera-1'; 'casa-vera-02.jpeg'='vera-2'
 'casa-darian-01.jpeg'='darian-1'; 'casa-darian-02.jpeg'='darian-2'; 'casa-amara-01.jpeg'='amara-1'; 'casa-amara-02.png'='amara-2'
 'casa-elara-01.jpeg'='elara-1'; 'casa-elara-02.jpeg'='elara-2'; 'planta-reciclaje-02.png'='reciclaje'
 'oliveros.jpeg'='oliveros'; 'psiquiatrico-01.jpeg'='psiquiatrico-1'; 'psiquiatrico-02.jpeg'='psiquiatrico-2'
}
foreach ($clave in $rutas.Keys) {
  $patron = 'data-removed-src="[^\"]*/' + [regex]::Escape($clave) + '"'
  $sustituto = 'src="../../imagenes/geografia/' + $rutas[$clave] + '.jpg"'
  $html = [regex]::Replace($html, $patron, $sustituto, [Text.RegularExpressions.RegexOptions]::IgnoreCase)
}
[IO.File]::WriteAllText($archivo, $html, [Text.UTF8Encoding]::new($false))
