# Rediseño integral de Doctor Visión

## Alcance y restricciones

Rediseñar la experiencia completa de la web existente, conservando su contenido factual, activos locales, marca reconocible y lógica funcional. Aplicar principios de dirección de arte, claridad de interfaz y motion design inspirados en Taste Skill, Impeccable y Emil Kowalski Design Engineering, sin instalar plugins o ejecutables, ejecutar scripts externos ni publicar. Reutilizar HTML, CSS y JavaScript estáticos; no añadir dependencias ni servicios.

Duly es exclusivamente el chatbot: su retrato, expresiones, video y personalidad visual deben aparecer solo en el área conversacional del hero. El chatbot responde a partir del contenido publicado por el sitio y no guarda conversaciones. Mantener las 27 entradas de jornadas 2026 como históricas al llegar diciembre de 2026; no crear fechas futuras ni presentar una fecha vencida como activa. Las solicitudes solo preparan un mensaje que el visitante decide enviar por WhatsApp.

## Estructura y enfoque de implementación

- `public/index.html`: página única con navegación, portada/chat, propuesta de valor, proceso, programación e historial, servicios, comparador visual, galería, testimonios y equipo, FAQ, formulario, contacto, pie y diálogos. Conservar IDs, nombres de clase y etiquetas usados por `app.js`, además de encabezados semánticos, enlaces, etiquetas accesibles y textos factuales.
- `public/styles.css`: reemplazar el lenguaje visual anterior con un sistema coherente de tokens, tipografía, composición, componentes y breakpoints. Estilar tanto los elementos existentes como estados de interacción del calendario, chatbot, comparador, FAQ, formularios y diálogos.
- `public/app.js`: mantener el comportamiento actual y sus fuentes de datos. Solo modificar si el nuevo HTML exige un ajuste pequeño; nunca introducir una fuente de respuestas distinta del contenido publicado.
- `public/assets/`: reutilizar fotos reales locales, imágenes de condiciones visuales, logotipo y poses/vídeo existentes. No crear nuevos activos ni recurrir a imágenes genéricas.
- `plan.md` y `TODO.md`: conservar decisiones del rediseño y registrar resultados verificables.

El sitio permanece estático y usa el servidor de vista previa que ya existe en el puerto 3000. No necesita backend, almacenamiento de conversaciones, nuevos servicios ni paquetes.

## Dirección de diseño

### Movimiento de diseño

Óptica editorial contemporánea: el ritmo de una publicación cultural de salud, equilibrado por la serenidad accesible de una clínica local. Traducir a la web el criterio de Taste para composición, fotografía y carácter; el énfasis de Impeccable en jerarquía, copy legible y estados intencionales; y la interacción pequeña, rápida e interrumpible de Emil Kowalski. Son referencias de principios, no una instalación de herramientas ni una imitación literal.

### Principios centrales

1. **Orientación antes que ornamento:** agenda, servicios y contacto se entienden en una lectura rápida; una acción dominante por bloque.
2. **Cuidado humano con evidencia:** fotos locales reales, información publicada y detalle del trabajo clínico, sin inventar credenciales, fechas ni promesas.
3. **Contraste editorial:** alternancia medida de fondos claros y oscuros, titulares expresivos, márgenes generosos y composiciones asimétricas; evitar la plantilla repetitiva de tarjetas idénticas.
4. **Movimiento útil y reversible:** animar solo cuando clarifica respuesta, selección o apertura; duración breve, sin bloquear ni mover contenido bajo el usuario, y respetar `prefers-reduced-motion`.

### Filosofía de color

Usar el azul eléctrico de marca `#0001F2` como firma en enlaces de acción y acentos, no como relleno omnipresente. La portada debe ser clara y cálida, con títulos en tinta y el chat integrado como objeto blanco con encabezado en azul tinta sereno; reservar superficies oscuras para secciones puntuales de profundidad, no para el hero. Usar verde Doctor Visión `#91C12F` como acento de apoyo para estados y llamadas secundarias. Mantener ratios de contraste accesibles y el color nunca como único indicador.

### Paradigma de layout

Recorrido editorial de ancho amplio, alineado a un eje lateral flexible: portada clara en dos zonas desiguales con el chat real como contrapunto, sin que el botón flotante se superponga a la conversación; bloques de texto y fotografía en proporciones cambiantes; lista cronológica para el proceso; el calendario como módulo de alta legibilidad con pagos compactos y filtros fuera de bandas grises; mosaico fotográfico irregular para evidencia; pares asimétricos en servicios, FAQ y contacto. En móviles, convertir cada composición en un flujo vertical natural, controles de anchura completa cuando convenga y sin tablas que requieran desplazamiento horizontal.

### Elementos distintivos

- Regla azul fina y numeración de índice para marcar comienzos de sección sin añadir decoración gratuita.
- Marco de “lente” circular/lineal en un puñado de detalles del comparador y de la fotografía, no una retícula ornamental repetida.
- Pieza fotográfica recortada en gran formato y rótulo editorial breve para dar carácter local a la experiencia.

### Filosofía de interacción y animación

Feedback inmediato mediante color, borde, opacidad y pequeños cambios de posición; transiciones de 140–240 ms con easing natural. Los elementos aparecen al entrar en pantalla solo si se puede evitar contenido oculto/flash y sin afectar lectura o teclado. Hover únicamente para dispositivos que lo soportan. FAQ, botones, filtros, campo de comparación y envío por WhatsApp mantienen estados visibles y foco claro. El panel de Duly abre con desvanecido corto; el avatar muestra expresión de pensamiento al consultar y video breve al responder, siempre en el chatbot, con controles accesibles y movimiento reducido atendido.

### Sistema tipográfico

Mantener `Plus Jakarta Sans`, que ya está enlazada localmente desde Google Fonts, para navegación, cuerpo, controles y datos; no cargar una segunda familia. Para titulares grandes, usar una serif editorial del sistema (`Georgia`, `Times New Roman`) en contraste limitado, con escala fluida (`clamp`), ancho de lectura contenido y jerarquía consistente. Precios, horarios y fechas usan numerales tabulares.

### Esencia y voz de marca

**Posicionamiento:** atención visual cercana en Valera y en jornadas itinerantes; explica con claridad cómo consultar una evaluación, elegir lentes y pedir información actualizada. **Personalidad:** humana, precisa, resolutiva.

Los titulares suenan directos y empáticos; las acciones empiezan con verbos concretos; las notas dicen qué ocurre después y quién decide. Ejemplos: “Una evaluación clara. El siguiente paso, también.” y “Consulta la programación confirmada; si aún no hay fechas, te lo decimos.”

### Wordmark y color de firma

Conservar el logotipo oficial local existente, sin redibujar ni sustituirlo por texto tipográfico. Reforzar alrededor un sistema de señal óptica simple basado en barras horizontales y recortes limpios, sin modificar el archivo de marca. Color distintivo: azul Doctor Visión `#0001F2`, reservado para puntos de enfoque y acciones primarias.

## Requisitos visuales y de contenido

- Renovar de forma cohesionada navegación, hero con interfaz conversacional, secciones de historia/propuesta, proceso, calendario e historial, servicios, patologías/comparador, galería, testimonios/equipo, FAQ, contacto/formulario y footer.
- Conservar datos, textos, precios, canales, sedes, horarios, tarifas y 27 entradas de 2026; no fabricar próximas fechas. Mantener vacía/explicativa la zona de próximas jornadas cuando no haya fechas vigentes.
- Mantener a Duly como chatbot y fuente de respuesta circunscrita a la información actual del sitio; no usar retratos, poses o video fuera del chat. No prometer IA generativa.
- Preservar inscripción gratuita, validación y formulario limitado a contacto; explicar que continuar abre WhatsApp con un mensaje revisable, sin guardar ni enviar automáticamente los datos.
- Mantener accesibilidad, teclado, foco, áreas táctiles y preferencia de movimiento reducido, así como responsive desde móvil hasta escritorio.
- Mantener intactas interacciones funcionales actuales: navegación responsive, búsqueda y filtros del calendario, respuestas/sugerencias de Duly, comparador, galería, FAQ, diálogo legal y formulario.


## Afinado de revisión visual — diciembre de 2026

Se prioriza una identidad óptica luminosa con fondos marfil/azul pálido en degradados cercanos, tinta oscura para el texto y azul óptico `#3E5D93` para acciones y detalles; el logotipo oficial conserva sus colores. Los servicios usan tarjetas claras con texto de alto contraste, sin fondo azul eléctrico. La galería conserva las nueve fotos locales en una retícula uniforme con marcos discretos y captions siempre legibles, también en táctil. Contacto mantiene los datos publicados en tres tarjetas independientes y claras. El mensaje auxiliar de Duly queda sin círculo decorativo. La franja institucional deja de ser un bloque oscuro y se integra al degradado. Añadir revelados breves al scroll solo cuando el visitante no ha pedido movimiento reducido.
