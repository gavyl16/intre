# Guía de publicación y SEO – INTRE | PSICOLOXÍA

> Nadie puede garantizar el primer puesto en Google. Esta web deja bien hecha la parte técnica; el posicionamiento local depende sobre todo de Google Business Profile, reseñas y enlaces.

## Estructura
```
intre/
├── index.html            portada
├── 404.html  robots.txt  sitemap.xml  site.webmanifest  .htaccess
├── views/                resto de páginas (contacto, servicios, noticias, legales…)
├── css/                  estilos.min.css
├── js/                   script.js
└── assets/img/           imágenes, iconos y og-image.jpg
```
Para verla en local basta abrir `index.html` (no necesita servidor).

## 1. Antes de subir (obligatorio)
1. **Dominio**: la web usa `https://www.intrepsicoloxia.com`. Si es otro, busca y reemplaza ese texto en TODOS los archivos (HTML, `sitemap.xml`, `robots.txt`, `.htaccess`).
2. **Datos reales**: nº de colegiada (`G-00000`), teléfono, email, dirección, horario y textos legales (aviso legal, privacidad, cookies), idénticos en web, Google y directorios.
3. **Autorización sanitaria** de la Xunta para la consulta y su número en la publicidad.
4. **Fotos propias** (con `alt` descriptivo) y un `assets/img/og-image.jpg` de 1200x630.
5. **Hosting con HTTPS**. El `.htaccess` es para Apache; en Netlify/Vercel/Cloudflare Pages se configura en su panel (404 → `/404.html`).

## 2. Después de publicar
1. **Google Search Console**: verifica y envía `https://TUDOMINIO/sitemap.xml`; pide indexar la portada.
2. Bing Webmaster Tools (importa desde Search Console).
3. Prueba *Resultados enriquecidos* y *PageSpeed Insights*.

## 3. Lo que más pesa en SEO local
1. **Google Business Profile** (prioridad 1): categoría "Psicólogo", datos idénticos a la web, fotos, servicios; verifícala.
2. **Reseñas** legítimas, sin incentivos, y responder a todas (respetando la confidencialidad y el código deontológico).
3. **Coherencia NAP** (nombre, dirección, teléfono) en todos los sitios.
4. **Directorios**: Colegio Oficial de Psicoloxía de Galicia, Doctoralia, Top Doctors, Páginas Amarillas…
5. **Enlaces**: colegio, colaboraciones, medios locales, clubes deportivos, colegios.
6. **Contenido**: 1–2 artículos al mes (copia `views/noticia-….html`, cambia textos, añade a `views/noticias.html` y a `sitemap.xml`).

## 4. Qué incluye ya
- Un `<h1>` por página, título (≤60) y descripción (≤160) únicos, canonical, Open Graph y Twitter.
- JSON-LD: negocio local (dirección, coordenadas, horario), persona, servicios, artículos y migas.
- Sitemap, robots, 404, manifest, iconos y migas visibles.
- CSS minificado, WebP con dimensiones, carga diferida, JS `defer`, caché y compresión.
- Sin cookies ni rastreadores: el mapa de Google solo carga si el visitante lo pide.

## 5. Aviso legal
Revisa los textos legales con un profesional y con el Colegio antes de publicar (LSSI, RGPD, publicidad sanitaria).
