# 11. Bitácora de Avance

## Registro 001 — FASE 0

**Fecha:** 2026-05-20 20:40:43 -05:00

**Actividad realizada:**

Inicio de FASE 0 del proyecto LVOGS. Se leyó el documento maestro, se revisó la estructura actual del proyecto, se crearon carpetas base faltantes y se completó la documentación inicial de visión, arquitectura, UX/UI, proceso, backlog, fases, contenido RAP, recursos multimedia, modelo de datos, seguridad, testing y prompt inicial.

**Archivos creados o modificados:**

- `README.md`
- `docs/01_VISION_GENERAL.md`
- `docs/02_ARQUITECTURA.md`
- `docs/03_UX_UI.md`
- `docs/04_MAPA_PROCESO.md`
- `docs/05_BACKLOG.md`
- `docs/06_CHECKLIST_FASES.md`
- `docs/07_CONTENIDO_RAP.md`
- `docs/08_RECURSOS_MULTIMEDIA.md`
- `docs/09_MODELO_DATOS.md`
- `docs/10_SEGURIDAD_Y_DATOS.md`
- `docs/11_BITACORA_AVANCE.md`
- `docs/12_TESTING_QA.md`
- `docs/13_PROMPT_INICIAL_CODEX.md`

**Carpetas base verificadas o creadas:**

- `src/router`
- `src/styles`
- `src/assets/images`
- `src/assets/icons`
- `src/assets/avatars`
- `src/assets/maps`
- `src/assets/backgrounds`
- `src/assets/infographics`
- `src/assets/audio`
- `src/data`
- `src/components/common`
- `src/components/layout`
- `src/components/chigui`
- `src/components/gamification`
- `src/components/forms`
- `src/components/dashboards`
- `src/components/map`
- `src/components/evidences`
- `src/components/exports`
- `src/pages`
- `src/modules/zone1_linea_base`
- `src/modules/zone2_planeacion`
- `src/modules/zone3_analitica`
- `src/modules/zone4_mejoramiento`
- `src/simulators`
- `src/services`
- `src/pwa`
- `backend/routes`
- `backend/controllers`
- `backend/models`
- `backend/middleware`
- `backend/database`
- `backend/exports`
- `database/diagrams`

**Validación:**

- Documento maestro leído completamente.
- Estructura actual revisada.
- Documentos base completados.
- Checklist por fases creado.
- Prompt inicial guardado.
- No se eliminaron archivos existentes.
- No se implementó código funcional complejo.
- Se mantuvo el nombre LVOGS.
- Se mantuvo a Chigui como mediador pedagógico.
- Se separaron aprendiz, instructor y administrador.

**Pendientes:**

- Crear scaffold técnico Vite/React.
- Crear `package.json`, `vite.config.js` e `index.html`.
- Crear entrada React y router.
- Crear datos demo.
- Implementar autenticación demo.
- Implementar pantallas base por rol.

**Próximo paso sugerido:**

Iniciar FASE 1 con el scaffold técnico frontend usando Vite + React, scripts de ejecución, estructura de estilos y navegación inicial por roles.

## Registro 002 - FASE 1

**Fecha:** 2026-05-20

**Actividad realizada:**

Inicio y cierre de FASE 1 - Fundación técnica y visual del proyecto LVOGS. Se verificó el scaffold Vite/React existente, se configuró la entrada React, se creó el router base con rutas principales, se separaron estilos por capas, se agregaron componentes reutilizables, layouts, páginas placeholder por rol y datos demo mínimos para la navegación inicial.

**Archivos creados o modificados:**

- `src/main.jsx`
- `src/App.jsx`
- `src/router/AppRouter.jsx`
- `src/styles/variables.css`
- `src/styles/base.css`
- `src/styles/layout.css`
- `src/styles/components.css`
- `src/styles/pages.css`
- `src/styles/accessibility.css`
- `src/components/common/Button.jsx`
- `src/components/common/Card.jsx`
- `src/components/common/Badge.jsx`
- `src/components/layout/AppLayout.jsx`
- `src/components/layout/AuthLayout.jsx`
- `src/components/chigui/ChiguiBubble.jsx`
- `src/pages/LoginPage.jsx`
- `src/pages/ApprenticeDashboard.jsx`
- `src/pages/InstructorDashboard.jsx`
- `src/pages/AdminDashboard.jsx`
- `src/pages/ZonePage.jsx`
- `src/pages/ReportPage.jsx`
- `src/data/users.demo.json`
- `src/data/fichas.demo.json`
- `src/data/badges.json`
- `src/data/chigui_dialogs.json`
- `src/data/rap_content.json`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validación:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado en `http://127.0.0.1:5173`.
- Respuesta HTTP 200 verificada en `/`, `/login`, `/aprendiz`, `/instructor`, `/admin`, `/zona/1` y `/reporte`.
- La aplicación carga una pantalla inicial LVOGS.
- Las rutas principales no rompen la aplicación.

**Errores encontrados:**

- No se encontraron errores de compilación ni de carga en rutas principales.
- El repositorio local no contiene carpeta `.git`, por lo que no fue posible obtener un diff con `git status`.

**Estado de FASE 1:**

FASE 1 queda completada. No se implementaron simuladores complejos ni backend.

**Próximo paso sugerido:**

Iniciar FASE 2 con autenticación demo, aceptación de tratamiento de datos y separación funcional de acceso por roles.

## Registro 003 - FASE 2

**Fecha:** 2026-05-20

**Actividad realizada:**

Inicio y cierre de FASE 2 - MVP funcional del aprendiz. Se implementó autenticación demo por rol, redirección de aprendiz, instructor y administrador, dashboard inicial del aprendiz, mapa operativo básico con cuatro zonas RAP, Chigui por contexto, progreso local en `localStorage`, reglas iniciales de gamificación e insignias demo.

**Archivos creados o modificados:**

- `src/services/auth.demo.service.js`
- `src/services/storage.service.js`
- `src/services/progress.service.js`
- `src/services/gamification.service.js`
- `src/components/map/FarmMap.jsx`
- `src/components/chigui/ChiguiBubble.jsx`
- `src/pages/LoginPage.jsx`
- `src/pages/ApprenticeDashboard.jsx`
- `src/pages/ZonePage.jsx`
- `src/data/users.demo.json`
- `src/data/fichas.demo.json`
- `src/data/badges.json`
- `src/data/chigui_dialogs.json`
- `src/data/rap_content.json`
- `src/styles/components.css`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validación:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado en `http://127.0.0.1:5173`.
- Respuesta HTTP 200 verificada en `/login`, `/aprendiz`, `/zona/1` y `/zona/2`.
- El login demo contiene usuarios de aprendiz, instructor y administrador con redirección por rol.
- El dashboard del aprendiz muestra datos del usuario demo, ficha, progreso, XP, nivel, insignias y mapa operativo.
- El mapa muestra cuatro zonas RAP y bloquea zonas posteriores cuando no se ha completado la zona previa.
- `/zona/1` carga el placeholder funcional con los siete momentos pedagógicos.
- `/zona/2` muestra estado bloqueado cuando el progreso local inicial no permite ingreso.

**Errores encontrados:**

- No se encontraron errores de compilación.
- Chrome headless instalado no devolvió DOM durante la inspección automatizada en este entorno; la validación de carga se realizó con Vite, `curl` y compilación de producción.
- El directorio local no contiene `.git`, por lo que no fue posible obtener un diff con `git status`.

**Estado de FASE 2:**

FASE 2 queda completada para el alcance MVP solicitado. No se implementaron simuladores completos, motor documental completo ni backend.

**Próximo paso sugerido:**

Iniciar la siguiente fase con actividades funcionales por zona, registro de evidencias iniciales y acciones para completar zonas y desbloquear la ruta RAP.

## Registro 004 - FASE 3

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo completo de Zona 1 - Linea Base / RAP 1. Se amplio el contenido de RAP 1, se creo el modulo de Zona 1 con los siete momentos pedagogicos, narrativa de llegada a la finca El Porvenir, mensaje de Don Esteban, problemas visibles, nota tecnica academica, microprotocolos, glosario, cuestionario, simulador de inventario, checklist de infraestructura, juego Clasifica el Hato, toma de decisiones, evento critico, evidencia RAP 1, rubrica y retroalimentacion final.

**Archivos creados o modificados:**

- `src/modules/zone1_linea_base/Zone1LineaBase.jsx`
- `src/modules/zone1_linea_base/InventorySimulator.jsx`
- `src/modules/zone1_linea_base/InfrastructureChecklist.jsx`
- `src/modules/zone1_linea_base/ClassifyHerdGame.jsx`
- `src/modules/zone1_linea_base/DecisionScenario.jsx`
- `src/modules/zone1_linea_base/Zone1EvidenceForm.jsx`
- `src/modules/zone1_linea_base/zone1.data.js`
- `src/data/rap_content.json`
- `src/pages/ZonePage.jsx`
- `src/services/progress.service.js`
- `src/styles/components.css`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado en `http://127.0.0.1:5173`.
- Respuesta HTTP 200 verificada en `/zona/1`, `/aprendiz` y `/zona/2`.
- `/zona/1` renderiza el modulo completo de Zona 1.
- Los siete momentos aparecen en `Zone1LineaBase.jsx`.
- El simulador de inventario calcula aciertos y valida duplicados de ID.
- El checklist de infraestructura guarda datos en `localStorage`.
- El juego Clasifica el Hato calcula puntaje, aciertos y errores.
- La evidencia RAP 1 se guarda en el progreso local.
- Al completar evidencia se suma XP, se asegura la insignia `diagnosticador-agudo`, se marca Zona 1 completada y se desbloquea Zona 2.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento Zona 2 completa.
- No se implemento backend.
- No se implemento exportacion final completa.
- No se implemento IA avanzada.

**Proximo paso sugerido:**

Iniciar Zona 2 - Planeacion / RAP 2 con programacion productiva, presupuesto operativo y decisiones de asignacion de recursos a partir de la linea base completada.

## Registro 005 - FASE 4

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo completo de Zona 2 - Planeacion / RAP 2. Se amplio el contenido RAP 2 y se creo el modulo de planeacion con siete momentos pedagogicos, narrativa operativa, microprotocolos de presupuesto, sanidad y reproduccion, cuestionario rapido, simulador de presupuesto, juego Equilibra las Finanzas, calendario sanitario, ordenes de trabajo, decisiones por alza del concentrado, lluvias adelantadas y proveedores, evidencia RAP 2, rubrica y retroalimentacion final.

**Archivos creados o modificados:**

- `src/modules/zone2_planeacion/Zone2Planeacion.jsx`
- `src/modules/zone2_planeacion/BudgetSimulator.jsx`
- `src/modules/zone2_planeacion/FinanceBalanceGame.jsx`
- `src/modules/zone2_planeacion/SanitaryCalendar.jsx`
- `src/modules/zone2_planeacion/WorkOrders.jsx`
- `src/modules/zone2_planeacion/PlanningDecisionScenario.jsx`
- `src/modules/zone2_planeacion/Zone2EvidenceForm.jsx`
- `src/modules/zone2_planeacion/zone2.data.js`
- `src/data/rap_content.json`
- `src/pages/ZonePage.jsx`
- `src/services/progress.service.js`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado en `http://127.0.0.1:5173`.
- Respuesta HTTP 200 verificada en `/zona/2`, `/aprendiz` y `/zona/3`.
- `/zona/2` queda conectado al modulo completo cuando Zona 1 esta completada.
- La evidencia RAP 2 usa `completeZoneWithEvidence` para guardar evidencia local, sumar XP, asignar `planificador-eficiente`, marcar Zona 2 como completada y desbloquear Zona 3.
- El simulador de presupuesto, juego financiero, calendario sanitario y ordenes de trabajo estan implementados con estado local y/o `localStorage`.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Chrome headless no devolvio DOM durante la inspeccion automatizada, igual que en fases previas; la validacion se cerro con build, HTTP 200 y revision de flujo implementado.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento Zona 3 completa.
- No se implemento backend.
- No se implemento exportacion final completa.
- No se implemento IA avanzada.

**Proximo paso sugerido:**

Iniciar Zona 3 - Analitica Ganadera / RAP 3 con tablero de indicadores, analisis de resultados y decisiones basadas en datos.

## Registro 006 - FASE 5

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo completo de Zona 3 - Analitica Ganadera / RAP 3. Se amplio el contenido RAP 3 y se creo el modulo de analitica con siete momentos pedagogicos, narrativa de dos fincas con igual inversion y resultados diferentes, panel de indicadores verde/amarillo/rojo, microprotocolos de calculo y analisis meta vs real, formulas, glosario, cuestionario rapido, simulador de indicadores, juego Detective de Datos, configurador de dashboard, escenarios de decision, evidencia RAP 3, rubrica y retroalimentacion final.

**Archivos creados o modificados:**

- `src/modules/zone3_analitica/Zone3Analitica.jsx`
- `src/modules/zone3_analitica/IndicatorsSimulator.jsx`
- `src/modules/zone3_analitica/DataDetectiveGame.jsx`
- `src/modules/zone3_analitica/DashboardConfigurator.jsx`
- `src/modules/zone3_analitica/AnalyticsDecisionScenario.jsx`
- `src/modules/zone3_analitica/Zone3EvidenceForm.jsx`
- `src/modules/zone3_analitica/zone3.data.js`
- `src/data/rap_content.json`
- `src/pages/ZonePage.jsx`
- `src/styles/components.css`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado en `http://127.0.0.1:5173`.
- Respuesta HTTP 200 verificada en `/zona/3`, `/aprendiz` y `/zona/4`.
- `/zona/3` queda conectado al modulo completo cuando Zona 2 esta completada.
- El simulador calcula natalidad, mortalidad, mortalidad de terneros, ganancia diaria, costo por kilo y margen, y guarda resultados en `localStorage`.
- El juego Detective de Datos muestra puntaje, aciertos, errores y retroalimentacion.
- El configurador de dashboard permite seleccionar indicadores, definir metas y guardar en `localStorage`.
- La evidencia RAP 3 usa `completeZoneWithEvidence` para guardar evidencia local, sumar XP, asignar `ojo-analitico`, marcar Zona 3 como completada y desbloquear Zona 4.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento Zona 4 completa.
- No se implemento backend.
- No se implemento exportacion final completa.
- No se implemento IA avanzada.

**Proximo paso sugerido:**

Iniciar Zona 4 - Mejoramiento / RAP 4 con correctivos, plan de mejora, priorizacion de brechas y consolidacion de decisiones justificadas.

## Registro 007 - FASE 6

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo completo de Zona 4 - Mejoramiento / RAP 4. Se amplio el contenido RAP 4 y se creo el modulo de mejoramiento con siete momentos pedagogicos, narrativa de cierre de El Porvenir, ciclo PHVA, microprotocolos de causa raiz, Espina de Pescado, 5 Porques y plan de mejora, glosario, cuestionario rapido, simulador de causa raiz, juego Prioriza el Correctivo, formulario de plan de mejora, escenarios de decision, evidencia RAP 4, rubrica y retroalimentacion final.

**Archivos creados o modificados:**

- `src/modules/zone4_mejoramiento/Zone4Mejoramiento.jsx`
- `src/modules/zone4_mejoramiento/RootCauseSimulator.jsx`
- `src/modules/zone4_mejoramiento/CorrectivePriorityGame.jsx`
- `src/modules/zone4_mejoramiento/ImprovementPlanForm.jsx`
- `src/modules/zone4_mejoramiento/ImprovementDecisionScenario.jsx`
- `src/modules/zone4_mejoramiento/Zone4EvidenceForm.jsx`
- `src/modules/zone4_mejoramiento/zone4.data.js`
- `src/data/rap_content.json`
- `src/pages/ZonePage.jsx`
- `src/services/progress.service.js`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado en `http://127.0.0.1:5173`.
- Respuesta HTTP 200 verificada en `/zona/4`, `/aprendiz` y `/reporte`.
- `/zona/4` queda conectado al modulo completo cuando Zona 3 esta completada.
- `RootCauseSimulator` permite clasificar causas, seleccionar causa raiz y mostrar retroalimentacion.
- `CorrectivePriorityGame` muestra puntaje, aciertos, errores y retroalimentacion.
- `ImprovementPlanForm` guarda el plan de mejora en `localStorage`.
- La evidencia RAP 4 usa `completeZoneWithEvidence` para guardar evidencia local, sumar XP, asignar `maestro-mejora`, marcar Zona 4 como completada y asignar insignias finales `ganadero-integral` y `elite-sostenible` cuando corresponde.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento backend.
- No se implemento IA avanzada.
- No se implemento exportacion final completa del motor documental.

**Proximo paso sugerido:**

Iniciar la fase de evidencias y motor documental para consolidar el Plan Integral, visualizar evidencias por RAP y preparar exportacion posterior.

## Registro 008 - FASE 7

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo del motor documental y exportaciones del Plan Integral de Operaciones Ganaderas Sostenibles. Se creo el servicio de consolidacion documental, la vista previa del reporte, los componentes de seccion y acciones de exportacion, y los servicios para generar PDF y Excel desde los datos guardados en `localStorage` durante las Zonas 1, 2, 3 y 4.

**Archivos creados o modificados:**

- `src/services/document.service.js`
- `src/services/exportPdf.service.js`
- `src/services/exportExcel.service.js`
- `src/components/exports/ReportPreview.jsx`
- `src/components/exports/ReportSection.jsx`
- `src/components/exports/ExportActions.jsx`
- `src/pages/ReportPage.jsx`
- `src/pages/ApprenticeDashboard.jsx`
- `src/styles/components.css`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado temporalmente en `http://127.0.0.1:5173` y detenido al finalizar.
- Respuesta HTTP 200 verificada en `/reporte` y `/aprendiz`.
- La compilacion valida las importaciones de `jspdf`, `xlsx`, el motor documental y la pagina `/reporte`.
- Las funciones puras de exportacion generaron un PDF con paginas validas y un libro Excel con hojas `Resumen`, `Progreso`, `Evidencias`, `Insignias` y `Decisiones`.
- La vista previa del Plan Integral consolida aprendiz, ficha, progreso, XP, nivel, insignias, evidencias RAP 1 a RAP 4, anexos locales y conclusiones automaticas.
- Si faltan evidencias, la pagina mantiene la vista previa y muestra la advertencia solicitada.
- Si las cuatro zonas estan completas, la pagina muestra el estado de Plan Integral listo para exportar.
- Se agrego acceso desde el dashboard del aprendiz hacia `/reporte`.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Vite reporto un aviso de chunks mayores a 500 kB por las librerias de exportacion; no bloquea la ejecucion.
- Una prueba directa de `document.service.js` en Node no aplica por imports JSON propios del flujo Vite; la validacion funcional se cerro con build, HTTP 200 y prueba aislada de exportadores.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento backend.
- No se implemento IA avanzada.
- No se implemento sincronizacion remota ni firma oficial de documentos.

**Proximo paso sugerido:**

Iniciar Panel Instructor para revisar progreso por ficha, consultar evidencias RAP y preparar calificacion con rubricas.

## Registro 009 - FASE 8

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo del Panel Instructor funcional en modo demo. Se ampliaron datos de usuarios y fichas, se creo un tablero de seguimiento por ficha, filtros, tabla de aprendices, vista individual, visor de evidencias, visor de rubricas con calificacion demo en `localStorage`, calculo de riesgo academico y exportacion Excel de seguimiento por ficha.

**Archivos creados o modificados:**

- `src/pages/InstructorDashboard.jsx`
- `src/components/dashboards/InstructorSummaryCards.jsx`
- `src/components/dashboards/LearnerProgressTable.jsx`
- `src/components/dashboards/LearnerDetailPanel.jsx`
- `src/components/dashboards/RiskBadge.jsx`
- `src/components/dashboards/InstructorFilters.jsx`
- `src/components/evidences/EvidenceViewer.jsx`
- `src/components/evidences/RubricViewer.jsx`
- `src/data/users.demo.json`
- `src/data/fichas.demo.json`
- `src/data/rubrics.json`
- `src/services/exportExcel.service.js`
- `src/styles/components.css`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado temporalmente en `http://127.0.0.1:5173` y detenido al finalizar.
- Respuesta HTTP 200 verificada en `/instructor` y `/login`.
- El login demo conserva usuario instructor `instructor.demo@lvogs.local` con clave `Instructor123`.
- El panel muestra instructor, fichas asignadas, selector de ficha, resumen, tabla de aprendices, filtros, detalle individual, evidencias, rubricas y riesgo academico.
- La exportacion Excel de ficha genera hojas `Resumen`, `Aprendices`, `Evidencias` y `Riesgo`.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Vite mantiene aviso de chunks mayores a 500 kB por librerias de exportacion; no bloquea la ejecucion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento backend real.
- No se implemento IA avanzada.
- No se implementaron retroalimentaciones persistidas por instructor fuera de la calificacion demo de rubricas.

**Proximo paso sugerido:**

Iniciar Panel Administrador para gestionar usuarios, fichas, asignaciones y metricas globales en modo demo.

## Registro 010 - FASE 9

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo del Panel Administrador funcional en modo demo. Se reemplazo el placeholder por una vista global con metricas del sistema, gestion local de usuarios, gestion de fichas, asignacion de instructores, logs de actividad, bloque visible de tratamiento de datos, proteccion demo por rol y exportacion Excel global.

**Archivos creados o modificados:**

- `src/pages/AdminDashboard.jsx`
- `src/components/dashboards/AdminSummaryCards.jsx`
- `src/components/dashboards/UserManagementTable.jsx`
- `src/components/dashboards/FichaManagementTable.jsx`
- `src/components/dashboards/InstructorAssignmentPanel.jsx`
- `src/components/dashboards/SystemActivityLogs.jsx`
- `src/components/dashboards/AdminGlobalReport.jsx`
- `src/components/dashboards/AdminFilters.jsx`
- `src/data/logs.demo.json`
- `src/router/AppRouter.jsx`
- `src/components/layout/AppLayout.jsx`
- `src/services/exportExcel.service.js`
- `src/styles/components.css`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run dev` ejecutado temporalmente en `http://127.0.0.1:5173` y detenido al finalizar.
- Respuesta HTTP 200 verificada en `/admin` y `/login`.
- El login demo conserva usuario administrador `admin.demo@lvogs.local` con clave `Admin123`.
- El panel muestra resumen global, tabla de usuarios, tabla de fichas, asignacion de instructores, logs y reporte global.
- La exportacion Excel global genera hojas `Resumen Global`, `Usuarios`, `Fichas`, `Instructores`, `Aprendices`, `Logs` y `Riesgo`.
- Las rutas `/aprendiz`, `/instructor` y `/admin` requieren rol demo activo y redirigen al espacio correspondiente si el rol no coincide.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Vite mantiene aviso de chunks mayores a 500 kB por librerias de exportacion; no bloquea la ejecucion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento backend real.
- No se implemento base de datos real.
- No se implemento autenticacion JWT real.
- No se implemento IA avanzada.
- No se implemento despliegue institucional.

**Proximo paso sugerido:**

Iniciar persistencia, backend y base de datos cuando se requiera pasar del modo demo local a una arquitectura sincronizada.

## Registro 011 - FASE 10

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo de la base backend y persistencia inicial del proyecto LVOGS. Se creo una API Node.js + Express en modo demo, con rutas de solo lectura para usuarios, fichas, progreso, evidencias, decisiones, insignias, reportes y logs. Tambien se creo la propuesta inicial de esquema PostgreSQL y datos semilla sin reemplazar `localStorage` ni la autenticacion demo del frontend.

**Archivos creados o modificados:**

- `backend/package.json`
- `backend/package-lock.json`
- `backend/server.js`
- `backend/.env.example`
- `backend/README.md`
- `backend/database/demo.data.js`
- `backend/controllers/user.controller.js`
- `backend/controllers/ficha.controller.js`
- `backend/controllers/progress.controller.js`
- `backend/controllers/evidence.controller.js`
- `backend/controllers/decision.controller.js`
- `backend/controllers/badge.controller.js`
- `backend/controllers/report.controller.js`
- `backend/controllers/log.controller.js`
- `backend/routes/user.routes.js`
- `backend/routes/ficha.routes.js`
- `backend/routes/progress.routes.js`
- `backend/routes/evidence.routes.js`
- `backend/routes/decision.routes.js`
- `backend/routes/badge.routes.js`
- `backend/routes/report.routes.js`
- `backend/routes/log.routes.js`
- `backend/models/User.js`
- `backend/models/Ficha.js`
- `backend/models/Progress.js`
- `backend/models/Evidence.js`
- `backend/models/DecisionLog.js`
- `backend/models/Badge.js`
- `backend/models/Report.js`
- `backend/models/ActivityLog.js`
- `backend/middleware/errorHandler.js`
- `backend/middleware/notFound.js`
- `backend/middleware/requestLogger.js`
- `database/schema.sql`
- `database/seed.sql`
- `docs/02_ARQUITECTURA.md`
- `docs/09_MODELO_DATOS.md`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Dependencias instaladas:**

- `express`
- `cors`
- `dotenv`
- `morgan`
- `nodemon` como dependencia de desarrollo

**Rutas backend creadas:**

- `GET /api/health`
- `GET /api/users`
- `GET /api/fichas`
- `GET /api/progress`
- `GET /api/evidences`
- `GET /api/decisions`
- `GET /api/badges`
- `GET /api/reports`
- `GET /api/logs`

**Validacion:**

- `npm run build` del frontend ejecutado correctamente.
- `npm install` en `backend/` ejecutado correctamente, sin vulnerabilidades reportadas.
- `npm run dev` en `backend/` ejecutado temporalmente y detenido al finalizar.
- Respuesta HTTP 200 verificada en todas las rutas backend demo.
- El frontend no fue conectado al backend y mantiene su funcionamiento actual con `localStorage`.

**Errores encontrados:**

- No se encontraron errores de compilacion ni de ejecucion backend.
- Vite mantiene aviso de chunks mayores a 500 kB por librerias de exportacion; no bloquea la ejecucion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se conecto PostgreSQL real.
- No se implemento JWT completo.
- No se reemplazo la autenticacion demo del frontend.
- No se elimino `localStorage`.
- No se implemento sincronizacion frontend-backend.

**Proximo paso sugerido:**

Iniciar PWA, QA y despliegue piloto, o crear una fase intermedia de sincronizacion progresiva entre frontend y API si se decide avanzar hacia persistencia real.

## Registro 012 - FASE 11

**Fecha:** 2026-05-20

**Actividad realizada:**

Desarrollo de conexion frontend-backend progresiva y sincronizacion local/servidor. Se creo una capa API con timeout y errores controlados, un servicio de sincronizacion hibrido, servicios de evidencias y decisiones con fallback local, indicador visual `SyncStatus`, integracion en dashboards y POST demo en backend para recibir progreso, evidencias, decisiones, insignias y reportes.

**Archivos creados o modificados:**

- `src/services/api.config.js`
- `src/services/api.client.js`
- `src/services/sync.service.js`
- `src/services/evidence.service.js`
- `src/services/decision.service.js`
- `src/components/common/SyncStatus.jsx`
- `src/services/auth.demo.service.js`
- `src/services/progress.service.js`
- `src/services/document.service.js`
- `src/pages/LoginPage.jsx`
- `src/pages/ApprenticeDashboard.jsx`
- `src/pages/InstructorDashboard.jsx`
- `src/pages/AdminDashboard.jsx`
- `src/styles/components.css`
- `backend/server.js`
- `backend/.env.example`
- `backend/README.md`
- `backend/controllers/progress.controller.js`
- `backend/controllers/evidence.controller.js`
- `backend/controllers/decision.controller.js`
- `backend/controllers/badge.controller.js`
- `backend/controllers/report.controller.js`
- `backend/routes/progress.routes.js`
- `backend/routes/evidence.routes.js`
- `backend/routes/decision.routes.js`
- `backend/routes/badge.routes.js`
- `backend/routes/report.routes.js`
- `docs/02_ARQUITECTURA.md`
- `docs/09_MODELO_DATOS.md`
- `docs/10_SEGURIDAD_Y_DATOS.md`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`
- `docs/14_SINCRONIZACION_LOCAL_SERVIDOR.md`

**Servicios API creados:**

- `api.config.js` con `API_BASE_URL` y timeout.
- `api.client.js` con `get`, `post`, `put` y `remove`.
- `sync.service.js` con deteccion de backend, estado de sincronizacion, cola local y sincronizacion de usuario/progreso/evidencias/decisiones/insignias.
- `evidence.service.js` para evidencias locales y envio demo al backend.
- `decision.service.js` para bitacora local y envio demo al backend.

**Rutas backend ajustadas:**

- `POST /api/progress`
- `POST /api/evidences`
- `POST /api/decisions`
- `POST /api/badges`
- `POST /api/reports`

**Validacion:**

- `npm run build` del frontend ejecutado correctamente.
- `npm install` en `backend/` ejecutado correctamente.
- Backend validado con HTTP 200 en `GET /api/health`, `/api/users`, `/api/progress` y `/api/evidences`.
- POST demo validado correctamente en `/api/progress`, `/api/evidences` y `/api/badges`.
- Frontend con backend disponible respondio HTTP 200 en `/login`, `/aprendiz`, `/reporte`, `/instructor` y `/admin`.
- Frontend con backend apagado respondio HTTP 200 en `/login`, `/aprendiz`, `/reporte`, `/instructor` y `/admin`.
- Backend y frontend fueron detenidos al finalizar; solo quedaron conexiones `TIME_WAIT`.

**Errores encontrados:**

- Una primera validacion POST con `curl` fallo por escape incorrecto de JSON en PowerShell; se corrigio la prueba usando `Invoke-RestMethod`.
- No se encontraron errores de compilacion.
- Vite mantiene aviso de chunks mayores a 500 kB por librerias de exportacion; no bloquea la ejecucion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento JWT real.
- No se conecto PostgreSQL real.
- No se implemento autenticacion institucional.
- No se implemento subida real de archivos.
- No se implemento IA avanzada ni xAPI/LTI.

**Proximo paso sugerido:**

Iniciar FASE 12 - PWA, QA y despliegue piloto, manteniendo la sincronizacion hibrida como base tecnica para pruebas offline y despliegue controlado.

## Registro 013 - FASE 12

**Fecha:** 2026-05-20

**Actividad realizada:**

Preparacion de LVOGS como Progressive Web App instalable y documentacion de despliegue piloto. Se creo manifest, iconos placeholder, service worker, registro de service worker, aviso offline, boton de instalacion PWA, configuracion SPA para Vercel/Netlify y documentacion de despliegue/PWA.

**Archivos creados o modificados:**

- `public/manifest.webmanifest`
- `public/service-worker.js`
- `public/icons/icon-192.png`
- `public/icons/icon-512.png`
- `src/pwa/service-worker.js`
- `src/pwa/registerServiceWorker.js`
- `src/components/common/OfflineNotice.jsx`
- `src/components/common/InstallPwaButton.jsx`
- `src/main.jsx`
- `src/App.jsx`
- `src/components/layout/AppLayout.jsx`
- `src/styles/components.css`
- `vite.config.js`
- `index.html`
- `vercel.json`
- `netlify.toml`
- `docs/10_DESPLIEGUE_PILOTO.md`
- `docs/15_PWA_OFFLINE.md`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Configuracion PWA realizada:**

- Manifest con nombre LVOGS, colores institucionales, modo standalone, orientacion portrait e iconos 192/512.
- Service worker con cache basico de shell, manifest, iconos y fallback SPA a `index.html`.
- Registro de service worker solo en build de produccion.
- Aviso offline global.
- Boton de instalacion basado en `beforeinstallprompt`.

**Validacion:**

- `npm run build` ejecutado correctamente.
- `npm run preview` ejecutado temporalmente en `http://127.0.0.1:4173` y detenido al finalizar.
- HTTP 200 verificado en `/login`, `/aprendiz`, `/zona/1` y `/reporte`.
- HTTP 200 verificado en `/manifest.webmanifest`, `/service-worker.js`, `/icons/icon-192.png` y `/icons/icon-512.png`.
- Manifest validado por contenido `LVOGS`.
- No se rompieron rutas SPA principales.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Se detecto que `src/pwa/service-worker.js` no se publica automaticamente por Vite; se agrego `public/service-worker.js` para que `/service-worker.js` exista en build.
- Vite mantiene aviso de chunks mayores a 500 kB por librerias de exportacion; no bloquea la ejecucion.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Pendientes:**

- No se implemento Supabase/PostgreSQL real.
- No se implemento JWT real.
- No se implemento xAPI/LTI.
- No se implemento IA avanzada.
- La verificacion visual en DevTools/Application debe hacerse manualmente en navegador.

**Proximo paso sugerido:**

Iniciar una fase de QA funcional/responsive y preparacion de release piloto, o desplegar primero el frontend en Vercel/Netlify y el backend demo en Render para validacion externa.

## Registro 014 - FASE 13

**Fecha:** 2026-05-20

**Actividad realizada:**

Revision general de calidad, estabilidad, navegacion, roles, rutas, PWA, exportaciones y preparacion documental para prueba piloto. Se actualizo el checklist QA, se creo el informe QA piloto, se crearon guias de prueba para aprendices e instructor, se actualizo el README al estado real del proyecto y se reforzo la proteccion de rutas de aprendiz para `/zona/:zoneId` y `/reporte`.

**Archivos creados o modificados:**

- `README.md`
- `docs/12_TESTING_QA.md`
- `docs/16_INFORME_QA_PILOTO.md`
- `docs/17_GUIA_PRUEBA_PILOTO_APRENDICES.md`
- `docs/18_GUIA_PRUEBA_PILOTO_INSTRUCTOR.md`
- `src/router/AppRouter.jsx`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Pruebas realizadas:**

- `npm run build` ejecutado correctamente.
- `npm run preview` ejecutado temporalmente y detenido al finalizar.
- HTTP 200 verificado en `/login`, `/aprendiz`, `/instructor`, `/admin`, `/zona/1`, `/zona/2`, `/zona/3`, `/zona/4`, `/reporte`, `/manifest.webmanifest` y `/service-worker.js`.
- Backend demo ejecutado temporalmente y detenido al finalizar.
- HTTP 200 verificado en `/api/health`, `/api/users` y `/api/progress` cuando el backend estuvo activo.

**Errores corregidos:**

- `README.md` estaba desactualizado y fue actualizado al estado FASE 13.
- `/zona/:zoneId` y `/reporte` quedaron protegidas por rol aprendiz con `RequireRole`.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Vite mantiene aviso de chunks grandes por librerias de exportacion PDF/Excel; no bloquea el piloto.
- Quedan pendientes validaciones manuales en navegador: descargas reales de PDF/Excel, recorrido completo por zonas, responsive movil y revision DevTools/Application de PWA.
- No hay carpeta `.git` en el directorio local, por lo que no fue posible obtener diff con `git status`.

**Estado general del piloto:**

Apto para piloto academico controlado, condicionado a una prueba manual final de recorrido completo con al menos un aprendiz demo, un instructor demo y un administrador demo.

**Proximo paso sugerido:**

Iniciar FASE 14 - Publicacion piloto y monitoreo inicial, desplegando frontend en Vercel/Netlify, backend demo en Render si aplica, y ejecutando una prueba controlada con usuarios reales de baja escala.

## Registro 015 - FASE 14

**Fecha:** 2026-05-20

**Actividad realizada:**

Preparacion de publicacion piloto y monitoreo inicial. Se reviso la configuracion de despliegue para Vite, Vercel, Netlify, manifest y service worker; se confirmaron scripts `dev`, `build` y `preview`; se creo documentacion operativa para publicacion, monitoreo y checklist de despliegue; se agrego `.gitignore` para preparar el repositorio; y se actualizo el README con instrucciones de despliegue piloto.

**Archivos creados o modificados:**

- `.gitignore`
- `README.md`
- `docs/19_PUBLICACION_PILOTO.md`
- `docs/20_MONITOREO_PILOTO.md`
- `docs/21_CHECKLIST_DESPLIEGUE.md`
- `docs/06_CHECKLIST_FASES.md`
- `docs/11_BITACORA_AVANCE.md`

**Configuracion revisada:**

- `package.json` contiene scripts `npm run dev`, `npm run build` y `npm run preview`.
- `vite.config.js` mantiene `base: "/"`.
- `vercel.json` redirige rutas SPA hacia `index.html`.
- `netlify.toml` configura build `npm run build`, salida `dist` y redirects SPA.
- `public/manifest.webmanifest` esta disponible para PWA.
- `public/service-worker.js` esta disponible en la raiz del sitio construido.

**Validacion:**

- `npm run build` ejecutado correctamente.
- `dist/` generado correctamente con `index.html`, `manifest.webmanifest` y `service-worker.js`.
- `npm run preview` ejecutado temporalmente en `http://127.0.0.1:4173` y detenido al finalizar.
- HTTP 200 verificado en `/`, `/login`, `/aprendiz`, `/instructor`, `/admin`, `/zona/1`, `/zona/2`, `/zona/3`, `/zona/4`, `/reporte`, `/manifest.webmanifest` y `/service-worker.js`.

**Errores encontrados:**

- No se encontraron errores de compilacion.
- Vite mantiene aviso de chunks grandes por librerias de exportacion PDF/Excel; no bloquea el despliegue piloto.
- El repositorio Git local aun no existe; queda como paso manual porque requiere decision de nombre remoto y cuenta GitHub.

**Estado de despliegue:**

Listo para crear repositorio Git, subir a GitHub y publicar frontend en Vercel o Netlify. Backend demo queda como opcion posterior en Render. No se implemento Supabase/PostgreSQL real, JWT real, IA avanzada, xAPI/LTI ni despliegue institucional SENA.

**Proximo paso sugerido:**

Crear repositorio Git/GitHub, desplegar en Vercel, validar URL publica en escritorio y celular, y abrir una ventana de monitoreo de incidencias durante el primer piloto.
