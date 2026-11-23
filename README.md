# Club Duchi — Remake Web Luxury & Conversión (Webzap)

Rediseño integral y demo funcional completa para **Club Duchi** (`https://clubduchi.com/`), hotel spa campestre, aguas termales certificadas y glamping piramidal ubicado en el **Kilómetro 9 Vía Bogotá – La Calera**.

## 1. Estructura del Proyecto

```text
club-duchi/
├── index.html                      # Estructura semántica completa + SEO + 7 secciones + Modal de Detalle
├── css/
│   └── styles.css                  # Sistema de diseño Luxury (Forest Obsidian, Stone & Champagne Gold)
├── js/
│   └── app.js                      # Core interactivo (Wipe con niebla 1.25s, Vuelo 900ms, Buscador, 14 Planes)
├── INFORME-RESERVAS-CLUB-DUCHI.md  # Auditoría técnica del sistema actual de reservas y arquitectura Webzap
└── README.md                       # Documentación de instalación y guía de mantenimiento
```

## 2. Instalación y Ejecución Local

No requiere dependencias pesadas ni compilación para funcionar:

1. Abrir directamente `index.html` o servir la carpeta con cualquier servidor HTTP estático:
   ```powershell
   npx serve c:\Users\andre\OneDrive\Escritorio\WEBZAP\club-duchi -l 4173
   ```
2. Visitar `http://localhost:4173` en el navegador.
3. Para activar el **Modo Grabación de Cursor** (`?rec`), abrir `http://localhost:4173/?rec`.

## 3. Instrucciones para Futuras Actualizaciones

- **Actualizar precios, horarios o agregar nuevos planes:** Editar el arreglo `DUCHI_PLANS` en `js/app.js` (línea 40). Todos los cambios se reflejan automáticamente en la grilla principal, los filtros por categoría y la página de detalle con transición de vuelo (`shared-element flight`).
- **Cambiar fotografías de la galería oficial:** Actualizar el arreglo `DUCHI_GALLERY` en `js/app.js`.
- **Modificar números de WhatsApp de asesoras:**
  - **Nathalia Niño (Reservas & Planes Spa/Hospedaje):** `+57 315 2407088`
  - **Daniela Casas (Eventos & Planes Empresariales):** `+57 318 5135813`
- **Redes Sociales Oficiales vinculadas:**
  - **TikTok:** `https://www.tiktok.com/@clubduchi`
  - **Instagram:** `https://www.instagram.com/clubduchi_oficial/?hl=es`
