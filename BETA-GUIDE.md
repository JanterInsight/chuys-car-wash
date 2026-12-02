# BETA-GUIDE: Chuy'"'"'s Car Wash

> Guía para que un agente de IA construya la beta de este negocio
> Lee primero `SPEC.md` en esta misma carpeta. Esta guía indica CÓMO construirla.
> Skill complementaria de diseño/UI: **impeccable** (úsala para cada componente/sección).

---

## 🎯 Mentalidad Beta (no Alpha)

**Objetivo**: demo impresionante, funcional y rápida de enviar. **NO** la versión final.

- ✅ Construir: lo imprescindible para vender (ver MVP abajo)
- ⏸️ Dejar preparado pero NO implementado: todo lo de la "Fase Alpha" abajo
- 📌 Todo lo que se deje para alpha debe tener un `<!-- TODO(alpha): ... -->` en código y/o una nota en `PENDIENTES-ALPHA.md`

---

## 📦 MVP Beta (construir YA)

Orden sugerido de trabajo (usa `impeccable` en cada paso):

1. **Setup estructura** — carpetas `css/`, `js/`, `assets/`, `data/`, HTML base
2. **Design tokens** (`css/tokens.css`) — colores, tipografía, spacing, radios, sombras. Invoca `impeccable` para definir el sistema base coherente con el rubro del negocio
3. **Layout base** (`css/base.css`) — reset moderno, container, tipografía, utilidades
4. **Header + Nav** — sticky, menú hamburguesa funcional, CTA WhatsApp
5. **Hero** — headline del SPEC, CTA, imagen/ilustción atractiva del rubro
6. **Servicios** — grid de cards con iconos SVG (usar iconos del set definido en tokens)
7. **Galería** — grid lazy + lightbox JS
8. **Sobre nosotros / Diferenciadores** — solo con datos reales del informe
9. **Contacto + Ubicación** — WhatsApp destacado, formulario (mailto/Formspree), mapa, horario
10. **Footer** — redes, copyright, aviso privacidad
11. **Botón WhatsApp flotante** — fijo, accesible
12. **SEO/OG + JSON-LD + favicon**
13. **Responsive + accesibilidad + polish** (revisión final con `impeccable`)
14. **Deploy en GitHub Pages** y prueba en móvil real

---

## ⏸️ Fase Alpha (dejar PREPARADO, no construir)

Diseñar el código para que esto sea fácil de añadir después:

| Capacidad | Cómo dejarlo preparado en la beta |
|-----------|-----------------------------------|
| **CMS / edición de contenido** | Todo el contenido ya debe salir de `data/negocio.json` (o de `data-*` attributes en HTML) para migrar a CMS/API sin reescribir |
| **Blog / noticias** | Estructura de carpetas con `js/` modular + rutas HTML preparadas (`noticias.html` aunque esté vacía o redirija) |
| **Panel de administración** | Separar datos de presentación; ninguna funcionalidad crítica hardcodeada |
| **Multi-idioma (i18n)** | No hardcodear strings largos en JS; agrupar textos en objetos/JSON para extraerlos |
| **Reservas / citas online** | Dejar contenedor/sección en el HTML con `<!-- TODO(alpha): integrar calendario de reservas -->` |
| **Pagos / e-commerce** | cards de productos con estructura clara de precio/preparar para carrito |
| **SEO avanzado / analytics** | Estructura semántica correcta desde ya; dejar `<!-- TODO(alpha): Google Analytics -->` en `<head>` |
| **Testimonios reales** | Sección solo si hay datos; si no, comentario `<!-- TODO(alpha): añadir reseñas verificadas -->` |
| **Fotos reales del negocio** | Si no hay fotos: placeholders con `<!-- TODO(alpha): reemplazar por fotos reales -->` |
| **Dominio propio** | GitHub Pages funciona; documentar en README los pasos para `CNAME` |
| **Rendimiento extremo** | Buenas prácticas lazy/async ya aplicadas desde el inicio |

Cada mark TODO(alpha) debe recogerse también en `PENDIENTES-ALPHA.md`.

---

## 🎨 Uso de la skill `impeccable`

Invocar `impeccable` para:
- Definir/iterar el sistema de diseño (tokens, escalas, componentes)
- Revisar jerarquía visual, espaciado y tipografía de cada sección
- Pulir micro-interacciones (hover, focus, transiciones) — solo si suman
- Auditoría final de accesibilidad y responsive

**No** usar `impeccable` para reinventar la arquitectura: el stack ya está fijado (vanilla + GitHub Pages).

---

## 📋 Definition of Done (Beta)

- [ ] MVP completo, visible y navegable en móvil
- [ ] Datos reales del informe (nada inventado)
- [ ] Link WhatsApp verificado desde móvil
- [ ] URL pública de GitHub Pages funcionando
- [ ] `PENDIENTES-ALPHA.md` escrito con los TODO(alpha) del código
- [ ] Listo para enviar el link al cliente como demo

---

## 🔗 Referencias

- `SPEC.md` en esta carpeta = qué construir (contenido y requisitos)
- Esta guía = cómo construirlo (orden, mentalidad beta→alpha, uso de impeccable)
- Skill `impeccable` para diseño/UI/pulido

*Generado por skill `crear-spec` v2.0.0 — 2026-12-01*
