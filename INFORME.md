# Informe de rediseño — claudiosavoia.com.ar

## Implementación

- Sitio estático multipágina compatible con GitHub Pages y el dominio personalizado actual.
- Ocho páginas en español y ocho rutas equivalentes en inglés.
- Diseño editorial responsive en azul oscuro, blanco, gris y acentos cálidos.
- Menú accesible para dispositivos móviles y selector ES/EN visible.
- Fotografías, portada del libro, favicon y Google Analytics existentes integrados.
- Secciones de trayectoria, publicaciones, conferencias, multimedia, reconocimientos, libro y contacto.

## SEO y datos estructurados

- Título, descripción, canonical, Open Graph, Twitter Card y `hreflang` propios en cada ruta.
- Sitemap XML, robots.txt, página 404 y archivo CNAME.
- JSON-LD para Person, WebSite, WebPage y Book.
- Contenido principal renderizado directamente en HTML, sin depender de JavaScript.
- Un único H1 por página, jerarquía semántica y textos alternativos en imágenes.

## Fuentes verificadas

- Perfil oficial de autor en Clarín.
- Registro oficial de los Premios ADEPA 2018.
- Programa oficial del 55.º Coloquio de IDEA.
- World Compliance Association Argentina.
- Registros periodísticos de las jornadas de Paraná de 2023 y 2024.
- Ficha editorial de Planeta para *Espiados*.
- Videos publicados por el canal oficial de TN.

## Validación realizada

- 17 documentos HTML revisados, incluida la página 404.
- Enlaces y recursos internos verificados.
- JSON-LD parseado correctamente.
- Metadatos, Analytics y codificación UTF-8 comprobados.
- Respuestas HTTP 200 comprobadas en Inicio, versión inglesa y Conferencias.
- Revisión estructural de estilos responsive para escritorio, tablet y móvil.

## Pendientes editoriales

- Confirmar el número telefónico y su autorización antes de publicarlo.
- Aportar fotografías autorizadas de conferencias y encuentros.
- Verificar documentalmente FOPEA 2021 e IDEA 2018/2021 antes de incorporarlos.
- Ampliar la selección multimedia cuando existan enlaces oficiales adicionales.

## Mantenimiento

Los archivos editables están en `_source`. Las publicaciones y eventos se mantienen en arreglos de datos dentro de `generate.mjs`; el diseño está en `styles.css` y el menú en `site.js`. El sitio publicado no requiere dependencias ni proceso de compilación.
