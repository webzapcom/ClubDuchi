# Informe de Auditoría y Arquitectura de Reservas — Club Duchi (`clubduchi.com`)

Copia local en el repositorio del proyecto. Consulta también el artefacto interactivo generado para la presentación al cliente.

## Resumen de Hallazgos en `https://clubduchi.com/`

1. **Cuatro sistemas desconectados:**
   - **Amelia Booking (`v9.9.1`) + Bold Pagos (`v3.4.0`):** Incrustado en `#reserva` en las páginas de detalle de planes (4 pasos: Extras → Fecha y Hora → Tu Información → Pagos).
   - **WP WhatsApp (`v3.8.2`):** Enruta a las asesoras **Nathalia Niño (`+57 315 2407088`)** y **Daniela Casas (`+57 318 5135813`)**.
   - **Tienda WooCommerce (`/shop/`):** 12 productos sin categorizar, sin fotos reales (`woocommerce-placeholder.png`), sin calendario y con precios antiguos contradictorios.
   - **Formulario Elementor (`/contacto-2/`):** Formulario básico de 3 campos.

2. **Fricciones y errores críticos que frenan ventas:**
   - Botones **"¡Reserva ahora!"** rotos en la Portada (`/`), `/experiencias-2/` y `/eventos/` (apuntan a `#reserva`, que no existe en esas páginas).
   - Error crudo de Amelia en `/wildness-night-stay-experience/` (*"Oops... It seems like there are no employees or services created..."*).
   - Cero fechas disponibles en el calendario de `/plan-termales-cabalgata/` + texto pegado por error de parapente y cuatrimotos.
   - Campo `Teléfono` invisible (blanco sobre blanco) en el Paso 3 de Amelia en `/spa-pareja/`.
   - Discrepancias de precios entre el listado `/planes/`, las páginas internas y `/shop/`.

3. **Solución implementada en la Demo Webzap:**
   - Buscador interactivo en el Hero (Tipo de experiencia, Fecha de llegada, Salida/Turno y Visitantes).
   - Transición cinematográfica de vuelo (`900ms`) hacia la ficha de detalle de cada uno de los **14 planes reales**.
   - **Enrutamiento inteligente a WhatsApp con datos pre-cargados** (envía plan, precio oficial, fecha elegida y número de visitantes directamente a Nathalia Niño para Spa/Termales/Hospedaje o a Daniela Casas para Empresariales/Eventos) + botón de Pre-reserva Online integrable con **Bold Pagos en Línea**.
