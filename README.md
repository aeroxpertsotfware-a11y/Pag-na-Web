# Sitio web de AeroXpert

Proyecto independiente para la página pública de AeroXpert.

## Estructura

- `index.html`: página principal con contenido y menús de AeroXpert incorporados en el HTML.
- `pages/`: páginas internas del sitio.
- `css/`: estilos propios separados por responsabilidad.
- `css/legacy/`: estilos extraídos del HTML original, conservados durante la migración.
- `js/`: comportamiento, navegación y cambio de idioma.
- `js/legacy/`: scripts extraídos del HTML original, conservados durante la migración.
- `locales/`: textos en español e inglés.
- `assets/`: recursos propios organizados por tipo.
- `assets/vendor/`: copias locales de los estilos, scripts, fuentes e imágenes del tema actual.
- `scripts/`: utilidades locales para organizar y mantener el proyecto.

## Recursos y publicación

El diseño conserva las hojas de estilo y tipografías del tema existente, con sus recursos servidos desde este proyecto. No necesita el servidor WordPress de referencia. Se retiraron sus integraciones de seguimiento, consentimiento, formularios y precarga de enlaces, además del respaldo HTML que exponía nuevamente el sitio original.

Publicar el directorio completo, incluyendo `assets/vendor/`, `css/` y `js/`. Actualizar también el HTML en la caché del alojamiento/CDN, si existe. Subir únicamente `index.html` dejaría los recursos locales sin publicar.

Los enlaces de demostración y contacto usan el WhatsApp de AeroXpert; el acceso a la plataforma conserva su destino actual. Los menús de escritorio y móvil contienen las opciones de AeroXpert desde el HTML, sin depender de JavaScript para retirar enlaces de terceros.

Validar antes de publicar:

```sh
python scripts/validate-local-assets.py
python -m http.server 8080
```

Abrir `http://localhost:8080` y revisar escritorio, móvil y los menús. La página debe cargar con las solicitudes externas bloqueadas. El validador comprueba recursos faltantes, dependencias remotas de estilos y referencias al sitio original.

## Convenciones

- El español es el idioma inicial y el inglés la alternativa.
- Los nombres de archivos usan minúsculas y guiones: `gestion-operacional.html`.
- Ningún recurso nuevo debe depender del dominio de la página de referencia.
- Los textos visibles deben identificarse mediante una clave de traducción.
