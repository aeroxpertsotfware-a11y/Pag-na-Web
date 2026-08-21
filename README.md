# Sitio web de AeroXpert

Proyecto independiente para la página pública de AeroXpert.

## Estructura

- `index.html`: página principal actual. Durante la migración conserva el código de referencia.
- `pages/`: páginas internas del sitio.
- `css/`: estilos propios separados por responsabilidad.
- `css/legacy/`: estilos extraídos del HTML original, conservados durante la migración.
- `js/`: comportamiento, navegación y cambio de idioma.
- `js/legacy/`: scripts extraídos del HTML original, conservados durante la migración.
- `locales/`: textos en español e inglés.
- `assets/`: recursos propios organizados por tipo.
- `reference/pagina-original.html`: respaldo sin modificar del archivo recibido.
- `scripts/`: utilidades locales para organizar y mantener el proyecto.

## Orden de migración

1. Separar los estilos propios en `css/`.
2. Separar el comportamiento en `js/`.
3. Trasladar los textos a `locales/es.json` y `locales/en.json`.
4. Sustituir imágenes, logos, enlaces y formularios externos.
5. Eliminar las dependencias de WordPress y servicios de la página de referencia.
6. Validar accesibilidad, diseño adaptable, SEO y rendimiento.

## Convenciones

- El español es el idioma inicial y el inglés la alternativa.
- Los nombres de archivos usan minúsculas y guiones: `gestion-operacional.html`.
- Ningún recurso nuevo debe depender del dominio de la página de referencia.
- Los textos visibles deben identificarse mediante una clave de traducción.
