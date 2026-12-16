# Certificado Médico Virtual

Sitio web estático para Certificado Médico Virtual — Dr. Felipe Mejía, Manizales, Colombia.

Certificados médicos ocupacionales virtuales: contratación, afiliación ARL, ingreso, egreso, exámenes periódicos y profesiogramas.

## Stack

Sitio 100% estático — sin frameworks, sin build step.

- `index.html` — home (landing)
- `examen-de-ingreso.html`, `afiliacion-arl.html`, `examen-periodico.html`, `examen-de-egreso.html`, `empresas.html` — páginas por servicio
- `politica-de-privacidad.html` — política de tratamiento de datos
- `styles.css` — estilos (tokens de diseño en `:root`)
- `script.js` — animaciones de scroll (contador, reveal de tarjetas), sin dependencias externas
- `analytics.js` — Google Analytics 4 y evento `generate_lead` en clics a WhatsApp; no carga nada mientras `GA_MEASUREMENT_ID` esté vacío
- `assets/` — logo, favicon e imagen para redes (OG)
- `robots.txt` / `sitemap.xml` — SEO técnico

## Desarrollo local

No requiere build. Basta con abrir `index.html` en el navegador, o servir con:

```bash
python3 -m http.server 8080
```

## Deploy

El repo no tiene un workflow de deploy (no existe `.github/workflows/`). El archivo `CNAME` sugiere GitHub Pages con el dominio en GoDaddy como DNS; confirmar dónde se publica antes de asumir la ruta.

## Analítica

GA4 está activo con el ID de medición `G-D2N0VT0G86` (cuenta "Certificado Médico Virtual", propiedad certificadomedicovirtual.com), definido en `GA_MEASUREMENT_ID` dentro de `analytics.js`. Cada clic en un enlace de WhatsApp envía `generate_lead` con `servicio` y `ubicacion` (tomados de los atributos `data-servicio` y `data-ubicacion` del enlace). Marcar `generate_lead` como evento clave en GA4.

## Contacto del negocio

WhatsApp: [+57 312 208 6535](https://wa.me/573122086535)
