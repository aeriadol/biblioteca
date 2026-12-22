# Mi biblioteca

Aplicación web de un solo archivo (`index.html`) para gestionar una biblioteca de libros físicos.

- Añadir libros con foto del ISBN (código de barras o número impreso), de uno en uno o en tanda.
- Datos desde Google Books, Open Library e ISBNdb (opcional).
- Leído, préstamos con historial y avisos, ubicación, sagas, tipo y género.
- Agrupar, ordenar, seleccionar y editar en lote, papelera, exportar a Excel.
- Sincronización entre dispositivos con una base de datos propia de Firebase (opcional).

## Archivos
`index.html` (la app), `manifest.webmanifest` y `sw.js` (instalación como app y modo sin conexión),
e iconos `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`.
Todos van en la raíz del repositorio.

## Publicar con GitHub Pages
1. Sube `index.html` a la raíz del repositorio.
2. En *Settings → Pages*, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. La app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Datos y claves
Este repositorio **no** contiene datos personales ni claves. Todo se guarda en el navegador de cada dispositivo
(claves de Google Books/ISBNdb) y en tu base de datos de Firebase (los libros).
No subas aquí copias de seguridad (`biblioteca.json`): pueden incluir tu URL y código secreto de sincronización.
