# LVOGS — DOCUMENTO MAESTRO PARA CODEX EN VS CODE

## Laboratorio Virtual de Operaciones Ganaderas Sostenibles

### Guía integral de desarrollo, control, trazabilidad y construcción por fases

**Versión:** 1.0

**Estado:** Documento maestro inicial

**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles

**Tipo:** Plataforma de Experiencia Formativa Inmersiva (PEFI)

**Propósito:** Servir como instrucción central de desarrollo para Codex integrado a VS Code

**Metodología:** Construcción progresiva por fases, archivo por archivo, módulo por módulo

**Prioridad estratégica:** Primero funcional, luego robusto, luego inteligente, luego institucional

---

# 1. INSTRUCCIÓN GENERAL PARA CODEX

Codex debe usar este documento como **guía principal de desarrollo** del proyecto LVOGS.

## Objetivos de Codex

1. Comprender la visión global del proyecto.
2. Construir el sistema por fases, sin saltarse dependencias críticas.
3. Mantener orden documental y técnico.
4. Registrar avances en archivos `.md`.
5. No eliminar ni cambiar componentes clave sin autorización.
6. Implementar una versión funcional completa y escalable.
7. Respetar la identidad visual, pedagógica y funcional del proyecto.
8. Mantener trazabilidad del avance del proyecto.

## Regla central del proyecto

> **No construir todo de una sola vez. Construir por fases, validando cada fase antes de avanzar.**

---

# 2. VISIÓN GENERAL DEL PROYECTO

LVOGS es una plataforma educativa inmersiva orientada a la formación técnica ganadera sostenible.

El aprendiz asume el rol de **Gestor de Operaciones Ganaderas Sostenibles** dentro de una finca laboratorio virtual.

La experiencia debe permitir al aprendiz:

- Diagnosticar una finca.
- Levantar línea base.
- Programar producción.
- Analizar indicadores.
- Tomar decisiones.
- Formular planes de mejora.
- Construir un Plan Integral de Operaciones Ganaderas Sostenibles.
- Exportar resultados y evidencias.

La plataforma debe integrar:

- Formación por competencias.
- Gamificación.
- Simulación.
- Evidencias.
- Seguimiento por instructor.
- Gestión por administrador.
- Persistencia de avance.
- Exportación de documentos.
- Enfoque inmersivo y visual.

---

# 3. REFERENTE CURRICULAR

## Competencia base SENA

**220601070 — Planear la producción en la empresa ganadera sostenible**

## Estructura formativa por RAP

| RAP | Función | Zona del laboratorio |
|-----|---------|----------------------|
| RAP 1 | Diagnóstico y línea base | Zona 1 — Línea Base |
| RAP 2 | Planeación y programación | Zona 2 — Planeación |
| RAP 3 | Analítica y evaluación | Zona 3 — Analítica Ganadera |
| RAP 4 | Correctivos y mejoramiento | Zona 4 — Mejoramiento |

---

# 4. ALCANCE ACTUAL DEL PROYECTO

## 4.1 Condiciones de alcance definidas

- El proyecto se desarrolla inicialmente como **prototipo académico funcional**.
- No requiere validación oficial institucional en esta fase.
- Los contenidos técnicos pueden incluir una **nota de referente legal y técnico**, por ejemplo:
  - ICA
  - FEDEGAN
  - AGROSAVIA
  - SENA
  - Buenas Prácticas Ganaderas
- Los videos 360° **no serán reales al inicio**, sino simulados con:
  - imágenes panorámicas,
  - recorridos interactivos,
  - galerías clicables,
  - mapas,
  - escenas inmersivas.
- El despliegue inicial será en **servidor gratuito**.
- El tratamiento de datos será con **aceptación académica básica del aprendiz**.
- La construcción será **por fases**, no de una sola vez.

## 4.2 Nota técnica que debe aparecer en el proyecto

> **Nota de referente técnico:** Este recurso se desarrolla con fines académicos y toma como referentes generales lineamientos técnicos y normativos del ICA, FEDEGAN, AGROSAVIA, SENA y buenas prácticas ganaderas. La validación técnica oficial podrá adelantarse en una fase institucional posterior.

---

# 5. ACEPTACIÓN DE TRATAMIENTO DE DATOS

Codex debe incluir en el registro del aprendiz un texto de aceptación como este:

> **Aceptación de tratamiento de datos:**
>
> Acepto el tratamiento de mis datos académicos, de acceso, progreso, evidencias y resultados dentro del entorno LVOGS exclusivamente con fines formativos, evaluativos y de seguimiento pedagógico. Entiendo que esta versión corresponde a un entorno académico de prueba y que una fase institucional posterior podrá complementar o ajustar esta política.

---

# 6. TECNOLOGÍAS BASE SUGERIDAS

## Frontend

- HTML5
- CSS3
- JavaScript modular
- Vite
- React (preferido para escalabilidad)
- React Router
- Chart.js
- SweetAlert2
- Anime.js
- jsPDF
- SheetJS (xlsx)
- Leaflet

## Backend

- Node.js
- Express.js

## Base de datos

- PostgreSQL
- Supabase (opcional como alternativa práctica)

## Despliegue piloto

- Vercel
- Netlify
- Render
- Railway
- Supabase
- GitHub Pages (solo si fuera una versión estática)

## PWA

- Manifest
- Service Worker
- LocalStorage / IndexedDB

---

# 7. PALETA VISUAL E IDENTIDAD DEL PROYECTO

## Paleta institucional SENA 2024

- Verde principal: `#39A900`
- Azul profundo: `#00304D`
- Verde oscuro: `#007832`
- Blanco: `#FFFFFF`
- Gris claro: `#F6F6F6`
- Negro: `#000000`
- Azul claro: `#50E5F9`
- Amarillo: `#FDC300`
- Violeta: `#71277A`

## Tipografía

- Principal: **Work Sans**
- Secundaria accesible: **Atkinson Hyperlegible**

## Estilo visual esperado

- Profesional
- Premium
- Institucional
- Inmersivo
- Gamificado
- Limpio
- Moderno
- Responsive
- Amigable
- Claro en navegación

---

# 8. ROLES DEL SISTEMA

## 8.1 Aprendiz

Debe poder:

- Registrarse.
- Iniciar sesión.
- Ver su dashboard.
- Recorrer la finca virtual.
- Ingresar a zonas.
- Resolver simuladores.
- Responder cuestionarios.
- Registrar evidencias.
- Recibir retroalimentación.
- Ver XP, nivel, insignias y progreso.
- Exportar su plan integral.

## 8.2 Instructor

Debe poder:

- Ver fichas asignadas.
- Filtrar aprendices por ficha.
- Ver progreso por RAP.
- Revisar evidencias.
- Calificar con rúbricas.
- Dejar retroalimentación.
- Detectar aprendices en riesgo.
- Activar eventos globales.
- Exportar reportes en Excel.

## 8.3 Administrador

Debe poder:

- Gestionar usuarios.
- Gestionar fichas.
- Asignar instructores.
- Ver métricas generales.
- Monitorear actividad.
- Cargar o actualizar contenidos base.
- Consultar logs.
- Exportar reportes globales.

---

# 9. EXPERIENCIA GENERAL DEL PRODUCTO

## Entornos principales

1. **Home / Login**
2. **Ruta del Aprendiz**
3. **Panel Instructor**
4. **Panel Administrador**

## Elementos transversales

- Chigui (mediador pedagógico)
- Gamificación
- Mapa operativo de finca
- Bitácora de decisiones
- Motor documental
- Exportaciones
- Modo responsive
- Accesibilidad
- Persistencia de avance

---

# 10. PERSONAJE MEDIADOR: CHIGUI

## Nombre

**Chigui**

## Funciones

- Dar bienvenida.
- Guiar al aprendiz.
- Presentar objetivos.
- Explicar tareas.
- Dar alertas.
- Felicitar logros.
- Retroalimentar errores.
- Recomendar recursos.
- Explicar decisiones y consecuencias.

## Fase inicial

Sistema basado en reglas y diálogos predefinidos.

## Fase futura

Sistema adaptativo con IA controlada.

---

# 11. ESTRUCTURA FUNCIONAL DEL PROYECTO

## Módulos principales

1. Autenticación y roles
2. Dashboard del aprendiz
3. Mapa de finca
4. Zona 1 — Diagnóstico
5. Zona 2 — Planeación
6. Zona 3 — Analítica
7. Zona 4 — Mejoramiento
8. Gamificación
9. Evidencias
10. Motor documental
11. Exportación PDF / Excel
12. Panel Instructor
13. Panel Administrador
14. Persistencia local
15. Backend y base de datos
16. PWA
17. Despliegue piloto

---

# 12. ESTRUCTURA DE CARPETAS RECOMENDADA

```txt
lvogs/
|-- README.md
|-- package.json
|-- vite.config.js
|-- index.html
|-- docs/
|   |-- 00_PROMPT_MAESTRO_LVOGS_CODEX.md
|   |-- 01_VISION_GENERAL.md
|   |-- 02_ARQUITECTURA.md
|   |-- 03_UX_UI.md
|   |-- 04_MAPA_PROCESO.md
|   |-- 05_BACKLOG.md
|   |-- 06_CHECKLIST_FASES.md
|   |-- 07_CONTENIDO_RAP.md
|   |-- 08_MODELO_DATOS.md
|   |-- 09_SEGURIDAD_Y_DATOS.md
|   |-- 10_DESPLIEGUE_PILOTO.md
|   |-- 11_BITACORA_AVANCE.md
|   |-- 12_RECURSOS_MULTIMEDIA.md
|   `-- 13_TESTING_QA.md
|-- src/
|   |-- main.js
|   |-- App.js
|   |-- router/
|   |-- styles/
|   |   |-- variables.css
|   |   |-- base.css
|   |   |-- layout.css
|   |   |-- components.css
|   |   |-- pages.css
|   |   `-- accessibility.css
|   |-- assets/
|   |   |-- images/
|   |   |-- icons/
|   |   |-- avatars/
|   |   |-- maps/
|   |   |-- backgrounds/
|   |   |-- infographics/
|   |   `-- audio/
|   |-- data/
|   |   |-- users.demo.json
|   |   |-- fichas.demo.json
|   |   |-- badges.json
|   |   |-- indicators.json
|   |   |-- rubrics.json
|   |   |-- scenarios.json
|   |   |-- rap_content.json
|   |   |-- chigui_dialogs.json
|   |   `-- logs.demo.json
|   |-- components/
|   |   |-- common/
|   |   |-- layout/
|   |   |-- chigui/
|   |   |-- gamification/
|   |   |-- forms/
|   |   |-- dashboards/
|   |   |-- map/
|   |   |-- evidences/
|   |   `-- exports/
|   |-- pages/
|   |   |-- LoginPage.jsx
|   |   |-- ApprenticeDashboard.jsx
|   |   |-- InstructorDashboard.jsx
|   |   |-- AdminDashboard.jsx
|   |   |-- ZonePage.jsx
|   |   |-- EvidencePage.jsx
|   |   |-- ReportPage.jsx
|   |   `-- SettingsPage.jsx
|   |-- modules/
|   |   |-- zone1_linea_base/
|   |   |-- zone2_planeacion/
|   |   |-- zone3_analitica/
|   |   `-- zone4_mejoramiento/
|   |-- simulators/
|   |   |-- inventorySimulator.js
|   |   |-- budgetSimulator.js
|   |   |-- indicatorsSimulator.js
|   |   `-- improvementSimulator.js
|   |-- services/
|   |   |-- auth.demo.service.js
|   |   |-- storage.service.js
|   |   |-- progress.service.js
|   |   |-- gamification.service.js
|   |   |-- exportPdf.service.js
|   |   |-- exportExcel.service.js
|   |   |-- sync.service.js
|   |   `-- alert.service.js
|   `-- pwa/
|       |-- manifest.json
|       `-- service-worker.js
|-- backend/
|   |-- server.js
|   |-- routes/
|   |-- controllers/
|   |-- models/
|   |-- middleware/
|   |-- database/
|   `-- exports/
`-- database/
    |-- schema.sql
    |-- seed.sql
    `-- diagrams/
```
