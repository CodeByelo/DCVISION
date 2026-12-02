# Doctor Visión — Contexto del negocio para rediseño web

> Fuente: https://doctorvision.online (home, /jornadas, una página de detalle de jornada, /politicas-de-privacidad, /condiciones-de-servicio).
> Extraído el 27/11/2026. Todo lo de abajo es contenido real publicado en el sitio; las notas marcadas con ⚠️ son inconsistencias o vacíos a confirmar con el cliente.

---

## 1. Identidad

| Campo | Valor |
|---|---|
| Nombre comercial | **Doctor Visión** (en el sitio aparece también "Doctor Vision", sin tilde) |
| Razón social | **Especialidades Ópticas Doctor Visión C.A.** |
| Rubro | Óptica / optometría + jornadas de salud visual itinerantes |
| Sede | Valera, Estado Trujillo, Venezuela (coords. aprox. 9.3228, -70.6069) |
| Cobertura | Nacional — jornadas en más de 10 estados |
| Rango de precio (schema) | $$ |
| Monedas | USD y VES (precios en USD anclados a la tasa BCV del día) |
| Dominio | doctorvision.online |
| Diseño actual por | Angel Arraiz (angelarraiz.com) |

**Tagline actual (hero):** "Bienvenido a Doctor Vision — Tu óptica y jornadas visuales en toda Venezuela"

**Meta description actual:** "Óptica líder en Venezuela: exámenes visuales, lentes de calidad y jornadas gratuitas. Cuida tu salud visual con Doctor Visión."

⚠️ El SEO dice "jornadas gratuitas", pero lo gratuito es **la inscripción**; el servicio cuesta desde 40 $ (ver §6). Conviene corregir ese mensaje en el rediseño.

---

## 2. Contacto

| Canal | Dato |
|---|---|
| Teléfono / WhatsApp principal | **+58 412 126 6365** (wa.me/584121266365) |
| Teléfono / WhatsApp (bot y páginas legales) | +58 424 715 5358 |
| Email | info@doctorvision.online |
| Instagram | [@doctorvision_ve](https://www.instagram.com/doctorvision_ve/) |
| Twitter/X | @doctorvision_ve (solo en metadatos, no verificado que exista) |
| Dirección | Valera, Trujillo, Venezuela (no hay dirección exacta de local) |

⚠️ Dos números distintos publicados. Confirmar cuál es el de citas y cuál el del bot.
⚠️ No hay dirección física exacta ni mapa embebido — preguntar si existe local de atención en Valera.

### Horario
- Lunes a viernes: 8:00 am – 6:00 pm
- Sábados: 9:00 am – 1:00 pm
- Domingos: cerrado

---

## 3. Propuesta de valor ("¿Por qué elegir Doctor Vision?")

> Somos una empresa comprometida con la Salud Visual de todos los venezolanos. Ofrecemos exámenes computarizados, refracción objetiva y subjetiva, monturas oftálmicas de alta calidad, cristales ópticos elaborados con tecnología de punta, y realizamos jornadas visuales en todo el territorio nacional, acercando la atención que te mereces a tu comunidad, a tu empresa, instituciones u organizaciones que deseen elevar la calidad de vida a través de una adecuada salud visual.

### Sobre nosotros
> En Doctor Vision nos dedicamos a cuidar tu salud visual con un enfoque integral. Contamos con especialistas en optometría y oftalmología, ofreciendo exámenes visuales precisos, lentes de calidad y jornadas visuales en todo el territorio nacional, acercando la atención profesional a cada comunidad.

Tres pilares:
1. **Exámenes visuales personalizados** — evaluaciones completas para detectar problemas de visión y recomendar la mejor solución.
2. **Lentes y monturas de calidad** — gran variedad de estilos modernos y cómodos.
3. **Jornadas visuales en todo el país** — atención especializada a comunidades, garantizando accesibilidad.

### Cifras (contadores del sitio)
| Métrica | Valor |
|---|---|
| Clientes atendidos | 1.000+ |
| Monturas disponibles | 700+ |
| Estados atendidos | 10+ |
| Jornadas visuales | 50+ |

⚠️ El listado de /jornadas muestra 27 jornadas en 2026; las 50+ serían históricas. Confirmar cifras actualizadas.

---

## 4. Servicios

| Servicio | Descripción publicada |
|---|---|
| Exámenes visuales personalizados | Evaluación completa con equipos especializados para detectar problemas visuales y prevenir enfermedades oculares. Examen computarizado, refracción objetiva y subjetiva. |
| Monturas y lentes oftálmicos | Más de 700 modelos de monturas con lentes de alta calidad. Cristales de visión sencilla, bifocales y progresivos/multifocales. |
| Asesoría profesional | Orientación para elegir la mejor solución visual y estética según estilo de vida y requerimientos médicos. |
| Jornadas visuales | Campañas de salud visual en más de 10 estados, con diagnóstico y venta de lentes a comunidades. |
| Lentes de contacto | Adaptación de lentes blandos y rígidos, con asesoría de uso correcto y seguro. |
| Salud visual infantil | Detección temprana de problemas visuales en niños para apoyar su desarrollo académico y personal. |

Lista corta usada en el footer: Exámenes Visuales · Lentes y Monturas · Jornadas Visuales · Optometría · Asesoría Visual.

### Público objetivo de las jornadas
- Comunidades
- Empresas (ej. Turboven, ESSERCA)
- Instituciones públicas y educativas (Zonas Educativas, UNELLEZ, Ministerio de Ambiente, escuelas)
- Organizaciones

---

## 5. Patologías que atienden

| Patología | Resumen | Texto del sitio |
|---|---|---|
| Miopía | Dificultad para ver objetos lejanos | Una de las patologías más comunes. Lentes correctivos y tratamientos personalizados para mejorar la visión a distancia. |
| Hipermetropía | Dificultad para enfocar objetos cercanos | Genera fatiga visual y dolores de cabeza. Se corrige con lentes y estudios especializados. |
| Astigmatismo | Visión borrosa o distorsionada a todas las distancias | Curvatura irregular de la córnea. Exámenes completos para detectarlo y soluciones ópticas que mejoran la nitidez. |
| Presbicia | Pérdida gradual de la visión de cerca | Condición natural de la edad. Lentes progresivos y multifocales. |
| Otras | Detección y orientación | Estrabismo, ambliopía, ojo seco, cataratas y más. |

---

## 6. Jornadas visuales — modelo de negocio (clave para el rediseño)

Es el corazón del negocio: hay una sección dinámica `/jornadas` con jornadas **activas** y **realizadas**, filtro, página de detalle por jornada y **formulario de inscripción** (con login de admin detrás).

### Condiciones publicadas en cada jornada
- **Inscripción gratuita.**
- **Servicio de salud visual desde 40 $**, con examen computarizado y "todo incluido": montura + cristales (visión sencilla, bifocales o progresivos) + estuche + paño. El precio varía según fórmula y diseño de cristales.
- **Con la compra de los lentes, la consulta queda exonerada.**
- La jornada incluye: examen computarizado, refracción subjetiva y objetiva, descarte de patologías del globo ocular, charlas sobre salud visual, atención y asesoría personalizada, variedad de monturas y cristales, corrección de defectos refractivos (miopía, hipermetropía, astigmatismo, presbicia).
- Horario típico de jornada: 8:00 – 18:00.
- El día de la jornada se paga una **inicial mínima de 25 $** (o el porcentaje equivalente si se usa Cashea según el nivel del usuario).

### Formas de pago
- Punto de venta · Pago Móvil · Zelle · Efectivo · Transferencia bancaria
- **Cashea**: lentes en cuotas sin intereses (descargar la app).
- **Plan de apartado personalizado**: pago máximo en 30 días continuos; los lentes se entregan al completar el pago.
- Precios en USD anclados a la tasa BCV del día.

### Formulario de inscripción (campos actuales)
Nombre · Apellido · Cédula · Teléfono · Sexo · Edad · Domicilio · Correo · ¿Visión borrosa o doble? · ¿Sequedad o ardor en los ojos? · ¿Dolor de cabeza recurrente? · Tiempo frente a pantallas (rangos) · Asistencia a la jornada (Sí/No).

### Historial de jornadas 2026 (publicado)

| Fechas | Jornada | Estado |
|---|---|---|
| 30/11 – 01/12 | El Vigía, Mérida — Escuela Grupo Tovar | Activa |
| 27/11 – 28/11 | Boconó, Trujillo — Trapiche de los Clavos | Activa |
| 22/11 | Punto Fijo, Falcón | Realizada |
| 19/11 | Tinaquillo, Cojedes | Realizada |
| 18/11 | ESSERCA, San Carlos, Cojedes | Realizada |
| 16/11 | Mirimire, Falcón | Realizada |
| 13/11 – 14/11 | Sabana de Mendoza, Trujillo | Realizada |
| 30/10 – 31/10 | Trapiche Los Clavos, Boconó, Trujillo | Realizada |
| 20/10 – 21/10 | Ministerio de Ambiente, San Carlos, Cojedes | Realizada |
| 19/10 | UNELLEZ San Carlos, Cojedes | Realizada |
| 16/10 | Punto Fijo, Falcón | Realizada |
| 15/10 | Vela de Coro, Falcón | Realizada |
| 29/09 – 30/09 | Trujillo capital | Realizada |
| 18/09 | Tinaquillo, Cojedes | Realizada |
| 17/09 | San Carlos, Cojedes | Realizada |
| 15/09 | Coro, Falcón | Realizada |
| 10/09 – 11/09 | Boconó, Trujillo | Realizada |
| 30/07 | Coro, Falcón | Realizada |
| 28/07 | Turboven, Maracay, Aragua | Realizada |
| 16/07 – 17/07 | Villa de Cura, Aragua | Realizada |
| 16/05 | Casa del PSUV, Mcpio. Anzoátegui, Cojedes | Realizada |
| 18/04 | Tinaquillo, Cojedes (SINAFUM) | Realizada |
| 16/04 – 17/04 | Zona Educativa, Mcpio. Tinaco, Cojedes | Realizada |
| 16/03 – 17/03 | Zona Educativa, Cojedes | Realizada |
| 15/03 – 15/04 | Zona Educativa sede San Carlos, Cojedes | Realizada |
| 27/02 – 28/02 | Sabana de Mendoza, Trujillo | Realizada |
| 26/01 – 28/01 | Valera, Trujillo | Realizada |

**Estados con presencia visible en 2026:** Trujillo, Mérida, Falcón, Cojedes, Aragua. (El SEO menciona también Mérida/Trujillo/Valera como keywords.)

---

## 7. Preguntas frecuentes (texto real)

1. **¿Necesito cita previa?** Recomendamos agendar con antelación para atención sin esperas; en jornadas se atiende por orden de llegada.
2. **¿Cuánto tarda un examen?** Entre 15 y 25 minutos.
3. **¿Tienen variedad de monturas?** Sí, más de 700 modelos para todas las edades, estilos y presupuestos.
4. **¿En qué estados trabajan?** Más de 10 estados de Venezuela.
5. **¿En cuánto tiempo entregan los lentes?** Entre 3 y 7 días hábiles según la fórmula; casos especiales pueden tardar más.
6. **¿Atienden niños y adultos mayores?** Sí, todas las edades.
7. **¿Ofrecen garantía?** Sí, en monturas y cristales.

---

## 8. Canales digitales y tecnología existente

- **Bot de WhatsApp Business** (ID 1529235245261853) para inscripción a jornadas, recordatorios y soporte. Automatizado con **Make.com**. Solo para mayores de 18 años.
- **Panel admin** con login (`/login`) que gestiona las jornadas — el rediseño debe conservar o reemplazar esta funcionalidad.
- Formulario de contacto en el home.
- Verificación de dominio de Facebook (Meta) presente → probable uso de Meta Ads / WhatsApp API.
- Stack actual: plantilla Bootstrap (tipo "Medilab"), AOS, Swiper, GLightbox, Font Awesome, Bootstrap Icons.

### Páginas legales existentes (conservar)
- `/politicas-de-privacidad` — orientada al bot de WhatsApp. Retención: citas 1 año, soporte 6 meses. Datos tratados por Meta y Make.com.
- `/condiciones-de-servicio` — orientada al bot. Ley aplicable: Venezuela.

---

## 9. Identidad visual actual (referencia, no obligatoria)

| Token | Valor |
|---|---|
| Theme color (navegador) | `#0000fe` (azul eléctrico) |
| Accent | `#000c42` (azul marino muy oscuro) |
| Headings / nav | `#2c4964` |
| Hover nav | `#1977cc` |
| Texto | `#444444` |
| Fondo alterno | `#f1f7fc` |
| Fuentes | Roboto (texto), Poppins (títulos), Raleway (navegación) |

### Assets disponibles en el sitio
- Logo: `https://doctorvision.online/img/logo.png` (300×80)
- Favicon / icono: `/assets/img/icon.png`, `/assets/img/apple-touch-icon.png`
- OG image: `/assets/img/og-image.jpg`
- Hero: `/assets/img/hero-bg.jpg` · Nosotros: `/assets/img/about.jpg`
- Galería (fotos reales de jornadas): `/assets/img/gallery/gallery-1.jpg` … `gallery-8.jpg`
- Patologías: `/assets/img/pathologies/{myopia,hypermetropia,astigmatism,presbyopia,others}.jpg`
- Logo Cashea: `/img/cashea.png`

---

## 10. Vacíos y preguntas para el cliente

- [ ] ¿Cuál es el número oficial: 0412-1266365 o 0424-7155358?
- [ ] ¿Tienen local físico en Valera? Dirección exacta y fotos.
- [ ] RIF de la empresa (no aparece en el sitio).
- [ ] Sección **"Equipo"**: está en el menú pero **no existe en la página**. Nombres, cargos y fotos de optometristas/oftalmólogos.
- [ ] ¿Año de fundación / historia?
- [ ] Cifras actualizadas (clientes, jornadas, estados).
- [ ] Testimonios reales de pacientes y logos de empresas/instituciones atendidas (permiso para usarlos).
- [ ] Marcas de monturas y cristales que manejan.
- [ ] ¿Se mantiene el panel de jornadas actual o se migra?
- [ ] ¿Existe Twitter/X @doctorvision_ve? ¿Tienen Facebook/TikTok?
- [ ] Logo en vector (SVG/AI) y manual de marca, si existe.
- [ ] Confirmar mensaje de precio: "desde 40 $ todo incluido" vs. "jornadas gratuitas".
