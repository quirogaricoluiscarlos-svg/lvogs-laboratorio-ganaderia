# 06. Checklist de Fases

## Convenciones

Estados:

- Pendiente
- En progreso
- Completado
- Bloqueado

Validacion:

- Documental
- Visual
- Funcional
- Tecnica
- QA

## FASE 0 - Documentacion, estructura y trazabilidad

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Leer documento maestro completo. | `docs/00_PROMPT_MAESTRO_LVOGS_CODEX.md` | Completado | Documental |
| Revisar estructura actual del proyecto. | Raiz, `docs`, `src`, `backend`, `database` | Completado | Tecnica |
| Crear o actualizar README. | `README.md` | Completado | Documental |
| Completar documentos base. | `docs/01_*` a `docs/13_*` | Completado | Documental |
| Crear checklist por fases. | `docs/06_CHECKLIST_FASES.md` | Completado | Documental |
| Registrar bitacora inicial. | `docs/11_BITACORA_AVANCE.md` | Completado | Documental |
| Guardar prompt inicial de Codex. | `docs/13_PROMPT_INICIAL_CODEX.md` | Completado | Documental |
| Crear carpetas base faltantes. | `src`, `backend`, `database` | Completado | Tecnica |
| No implementar codigo funcional complejo. | Proyecto completo | Completado | Revision |

## FASE 1 - Scaffold tecnico frontend

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Crear `package.json`. | `package.json` | Completado | Tecnica |
| Crear configuracion Vite. | `vite.config.js` | Completado | Tecnica |
| Crear HTML base. | `index.html` | Completado | Tecnica |
| Crear entrada React. | `src/main.jsx`, `src/App.jsx` | Completado | Funcional |
| Crear router base. | `src/router` | Completado | Funcional |
| Crear estilos globales. | `src/styles` | Completado | Visual |
| Validar ejecucion local. | `npm run dev` | Completado | Tecnica |

## FASE 2 - Autenticacion demo y roles

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Crear datos demo de usuarios. | `src/data/users.demo.json` | Completado | Funcional |
| Implementar servicio auth demo. | `src/services/auth.demo.service.js` | Completado | Funcional |
| Crear pantalla login/registro. | `src/pages/LoginPage.jsx` | Completado | Visual/Funcional |
| Incluir aceptacion de tratamiento de datos. | Login/registro, `docs/10_SEGURIDAD_Y_DATOS.md` | Completado | Legal basica |
| Separar rutas por rol. | `src/router` | Completado | Funcional |
| Redireccionar segun rol demo. | `src/pages/LoginPage.jsx`, `src/services/auth.demo.service.js` | Completado | Funcional |
| Crear dashboard MVP del aprendiz. | `src/pages/ApprenticeDashboard.jsx` | Completado | Visual/Funcional |
| Crear mapa operativo basico. | `src/components/map/FarmMap.jsx` | Completado | Visual/Funcional |
| Crear Chigui funcional por contexto. | `src/components/chigui/ChiguiBubble.jsx`, `src/data/chigui_dialogs.json` | Completado | Funcional |
| Crear progreso local. | `src/services/storage.service.js`, `src/services/progress.service.js` | Completado | Funcional |
| Crear gamificacion inicial. | `src/services/gamification.service.js`, `src/data/badges.json` | Completado | Funcional |
| Crear placeholder funcional de zona. | `src/pages/ZonePage.jsx` | Completado | Funcional |

## FASE 3 - Zona 1 Linea Base / RAP 1

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Ampliar contenido RAP 1. | `src/data/rap_content.json` | Completado | Documental/Funcional |
| Crear modulo completo Zona 1. | `src/modules/zone1_linea_base` | Completado | Funcional |
| Implementar 7 momentos pedagogicos. | `Zone1LineaBase.jsx` | Completado | Visual/Funcional |
| Implementar simulador de inventario. | `InventorySimulator.jsx` | Completado | Funcional |
| Implementar checklist de infraestructura. | `InfrastructureChecklist.jsx` | Completado | Funcional |
| Implementar juego Clasifica el Hato. | `ClassifyHerdGame.jsx` | Completado | Funcional |
| Implementar toma de decisiones. | `DecisionScenario.jsx` | Completado | Funcional |
| Implementar evidencia RAP 1 y rubrica. | `Zone1EvidenceForm.jsx` | Completado | Funcional |
| Completar Zona 1 con XP, insignia y desbloqueo de Zona 2. | `progress.service.js`, `gamification.service.js` | Completado | Funcional |
| Conectar `/zona/1` con modulo Zona 1. | `src/pages/ZonePage.jsx` | Completado | Funcional |

## FASE 4 - Zona 2 Planeacion / RAP 2

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Ampliar contenido RAP 2. | `src/data/rap_content.json` | Completado | Documental/Funcional |
| Crear modulo completo Zona 2. | `src/modules/zone2_planeacion` | Completado | Funcional |
| Implementar 7 momentos pedagogicos. | `Zone2Planeacion.jsx` | Completado | Visual/Funcional |
| Implementar simulador de presupuesto. | `BudgetSimulator.jsx` | Completado | Funcional |
| Implementar juego Equilibra las Finanzas. | `FinanceBalanceGame.jsx` | Completado | Funcional |
| Implementar calendario sanitario. | `SanitaryCalendar.jsx` | Completado | Funcional |
| Implementar ordenes de trabajo. | `WorkOrders.jsx` | Completado | Funcional |
| Implementar decisiones de planeacion. | `PlanningDecisionScenario.jsx` | Completado | Funcional |
| Implementar evidencia RAP 2 y rubrica. | `Zone2EvidenceForm.jsx` | Completado | Funcional |
| Completar Zona 2 con XP, insignia y desbloqueo de Zona 3. | `progress.service.js`, `gamification.service.js` | Completado | Funcional |
| Conectar `/zona/2` con modulo Zona 2. | `src/pages/ZonePage.jsx` | Completado | Funcional |

## FASE 5 - Zona 3 Analitica Ganadera / RAP 3

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Ampliar contenido RAP 3. | `src/data/rap_content.json` | Completado | Documental/Funcional |
| Crear modulo completo Zona 3. | `src/modules/zone3_analitica` | Completado | Funcional |
| Implementar 7 momentos pedagogicos. | `Zone3Analitica.jsx` | Completado | Visual/Funcional |
| Implementar simulador de indicadores. | `IndicatorsSimulator.jsx` | Completado | Funcional |
| Implementar juego Detective de Datos. | `DataDetectiveGame.jsx` | Completado | Funcional |
| Implementar dashboard configurable. | `DashboardConfigurator.jsx` | Completado | Funcional |
| Implementar decisiones analiticas. | `AnalyticsDecisionScenario.jsx` | Completado | Funcional |
| Implementar evidencia RAP 3 y rubrica. | `Zone3EvidenceForm.jsx` | Completado | Funcional |
| Completar Zona 3 con XP, insignia y desbloqueo de Zona 4. | `progress.service.js`, `gamification.service.js` | Completado | Funcional |
| Conectar `/zona/3` con modulo Zona 3. | `src/pages/ZonePage.jsx` | Completado | Funcional |

## FASE 6 - Zona 4 Mejoramiento / RAP 4

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Ampliar contenido RAP 4. | `src/data/rap_content.json` | Completado | Documental/Funcional |
| Crear modulo completo Zona 4. | `src/modules/zone4_mejoramiento` | Completado | Funcional |
| Implementar 7 momentos pedagogicos. | `Zone4Mejoramiento.jsx` | Completado | Visual/Funcional |
| Implementar simulador de causa raiz. | `RootCauseSimulator.jsx` | Completado | Funcional |
| Implementar juego Prioriza el Correctivo. | `CorrectivePriorityGame.jsx` | Completado | Funcional |
| Implementar formulario de plan de mejora. | `ImprovementPlanForm.jsx` | Completado | Funcional |
| Implementar decisiones de mejoramiento. | `ImprovementDecisionScenario.jsx` | Completado | Funcional |
| Implementar evidencia RAP 4 y rubrica. | `Zone4EvidenceForm.jsx` | Completado | Funcional |
| Completar Zona 4 con XP e insignias finales. | `progress.service.js`, `gamification.service.js` | Completado | Funcional |
| Conectar `/zona/4` con modulo Zona 4. | `src/pages/ZonePage.jsx` | Completado | Funcional |

## FASE 7 - Motor documental y exportaciones del Plan Integral

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Construir motor documental. | `src/services/document.service.js` | Completado | Documental/Funcional |
| Crear vista previa del Plan Integral. | `src/pages/ReportPage.jsx`, `src/components/exports` | Completado | Visual/Funcional |
| Consolidar datos del aprendiz, ficha, progreso, XP, nivel e insignias. | `src/services/document.service.js` | Completado | Funcional |
| Consolidar evidencias RAP 1, RAP 2, RAP 3 y RAP 4. | `src/services/document.service.js`, `src/services/progress.service.js` | Completado | Funcional |
| Mostrar alertas si faltan evidencias. | `src/components/exports/ReportPreview.jsx` | Completado | Funcional |
| Exportar PDF. | `src/services/exportPdf.service.js` | Completado | Funcional |
| Exportar Excel. | `src/services/exportExcel.service.js` | Completado | Funcional |
| Agregar acceso desde dashboard aprendiz. | `src/pages/ApprenticeDashboard.jsx` | Completado | Visual/Funcional |

## FASE 8 - Panel Instructor

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Crear dashboard instructor. | `src/pages/InstructorDashboard.jsx` | Completado | Visual/Funcional |
| Ver fichas asignadas. | `src/data/fichas.demo.json`, `src/data/users.demo.json` | Completado | Funcional |
| Revisar progreso por RAP. | `src/components/dashboards` | Completado | Funcional |
| Revisar evidencias. | `src/components/evidences/EvidenceViewer.jsx` | Completado | Funcional |
| Calificar con rubricas. | `src/data/rubrics.json`, `src/components/evidences/RubricViewer.jsx` | Completado | Funcional |
| Exportar reportes. | `src/services/exportExcel.service.js` | Completado | Funcional |

## FASE 9 - Panel Administrador

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Crear dashboard administrador. | `src/pages/AdminDashboard.jsx` | Completado | Visual/Funcional |
| Gestionar usuarios. | `src/components/dashboards/UserManagementTable.jsx`, `src/data/users.demo.json` | Completado | Funcional |
| Gestionar fichas. | `src/components/dashboards/FichaManagementTable.jsx`, `src/data/fichas.demo.json` | Completado | Funcional |
| Asignar instructores. | `src/components/dashboards/InstructorAssignmentPanel.jsx` | Completado | Funcional |
| Consultar metricas y logs. | `src/components/dashboards/AdminGlobalReport.jsx`, `src/components/dashboards/SystemActivityLogs.jsx`, `src/data/logs.demo.json` | Completado | Funcional |
| Exportar reporte global. | `src/services/exportExcel.service.js` | Completado | Funcional |
| Proteger rutas por rol demo. | `src/router/AppRouter.jsx`, `src/components/layout/AppLayout.jsx` | Completado | Funcional |

## FASE 10 - Persistencia, backend y base de datos

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Persistencia local. | `src/services/storage.service.js` | Completado | Funcional |
| Mantener frontend con `localStorage`. | `src/services/storage.service.js`, `src/services/progress.service.js` | Completado | Funcional |
| API Express demo. | `backend/server.js`, `backend/routes`, `backend/controllers` | Completado | Tecnica |
| Modelos documentales backend. | `backend/models` | Completado | Tecnica |
| Datos demo backend. | `backend/database/demo.data.js` | Completado | Funcional |
| Middleware basico. | `backend/middleware` | Completado | Tecnica |
| Modelo SQL. | `database/schema.sql` | Completado | Tecnica |
| Datos semilla. | `database/seed.sql` | Completado | Tecnica |
| Documentacion backend. | `backend/README.md` | Completado | Documental |
| Sincronizacion hibrida futura. | `src/services/sync.service.js` | Completado | Tecnica |

## FASE 11 - Conexion frontend-backend y sincronizacion hibrida

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Crear configuracion API. | `src/services/api.config.js` | Completado | Tecnica |
| Crear cliente API con fallback controlado. | `src/services/api.client.js` | Completado | Tecnica |
| Crear servicio de sincronizacion. | `src/services/sync.service.js` | Completado | Funcional |
| Crear indicador visual de sincronizacion. | `src/components/common/SyncStatus.jsx` | Completado | Visual/Funcional |
| Integrar estado de sincronizacion en dashboards. | `src/pages/ApprenticeDashboard.jsx`, `src/pages/InstructorDashboard.jsx`, `src/pages/AdminDashboard.jsx` | Completado | Funcional |
| Mantener login demo con fallback local. | `src/services/auth.demo.service.js`, `src/pages/LoginPage.jsx` | Completado | Funcional |
| Agregar sincronizacion de progreso. | `src/services/progress.service.js` | Completado | Funcional |
| Crear servicio de evidencias. | `src/services/evidence.service.js` | Completado | Funcional |
| Crear servicio de decisiones. | `src/services/decision.service.js` | Completado | Funcional |
| Habilitar POST demo backend. | `backend/controllers`, `backend/routes` | Completado | Tecnica |
| Documentar sincronizacion local/servidor. | `docs/14_SINCRONIZACION_LOCAL_SERVIDOR.md` | Completado | Documental |

## FASE 12 - PWA, QA y despliegue piloto

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Crear manifest PWA. | `public/manifest.webmanifest` | Completado | Tecnica |
| Crear iconos PWA. | `public/icons/icon-192.png`, `public/icons/icon-512.png` | Completado | Visual/Tecnica |
| Crear service worker. | `src/pwa/service-worker.js`, `public/service-worker.js` | Completado | Tecnica |
| Registrar service worker. | `src/pwa/registerServiceWorker.js`, `src/main.jsx` | Completado | Tecnica |
| Crear aviso offline. | `src/components/common/OfflineNotice.jsx` | Completado | Visual/Funcional |
| Crear boton de instalacion PWA. | `src/components/common/InstallPwaButton.jsx` | Completado | Visual/Funcional |
| Preparar despliegue piloto. | `docs/10_DESPLIEGUE_PILOTO.md`, `vercel.json`, `netlify.toml` | Completado | Tecnica |
| Documentar PWA/offline. | `docs/15_PWA_OFFLINE.md` | Completado | Documental |
| Validar build y preview. | `npm run build`, `npm run preview` | Completado | QA |

## FASE 13 - Pruebas piloto y QA general

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Actualizar checklist QA general. | `docs/12_TESTING_QA.md` | Completado | QA/Documental |
| Crear informe QA piloto. | `docs/16_INFORME_QA_PILOTO.md` | Completado | QA/Documental |
| Crear guia piloto para aprendices. | `docs/17_GUIA_PRUEBA_PILOTO_APRENDICES.md` | Completado | Documental |
| Crear guia piloto para instructor. | `docs/18_GUIA_PRUEBA_PILOTO_INSTRUCTOR.md` | Completado | Documental |
| Revisar flujo aprendiz. | `/login`, `/aprendiz`, `/zona/1` a `/zona/4`, `/reporte` | Completado | QA tecnica con pendientes manuales |
| Revisar flujo instructor. | `/instructor`, componentes dashboard instructor | Completado | QA tecnica con pendientes manuales |
| Revisar flujo administrador. | `/admin`, componentes dashboard administrador | Completado | QA tecnica con pendientes manuales |
| Revisar rutas principales. | Rutas SPA | Completado | HTTP 200 |
| Reforzar separacion de roles. | `src/router/AppRouter.jsx` | Completado | Funcional |
| Actualizar README al estado actual. | `README.md` | Completado | Documental |
| Validar build y preview. | `npm run build`, `npm run preview` | Completado | QA |
| Verificar backend demo si esta disponible. | `/api/health`, `/api/users`, `/api/progress` | Completado | QA tecnica |

## FASE 14 - Publicacion piloto y monitoreo inicial

| Actividad | Archivos relacionados | Estado | Validacion |
|-----------|-----------------------|--------|------------|
| Revisar configuracion de despliegue. | `package.json`, `vite.config.js`, `vercel.json`, `netlify.toml`, `public/manifest.webmanifest`, `public/service-worker.js` | Completado | Tecnica |
| Confirmar scripts de frontend. | `package.json` | Completado | Tecnica |
| Crear documentacion de publicacion piloto. | `docs/19_PUBLICACION_PILOTO.md` | Completado | Documental |
| Crear documentacion de monitoreo piloto. | `docs/20_MONITOREO_PILOTO.md` | Completado | Documental/QA |
| Crear checklist de despliegue. | `docs/21_CHECKLIST_DESPLIEGUE.md` | Completado | QA/Documental |
| Crear `.gitignore` para repositorio. | `.gitignore` | Completado | Tecnica |
| Actualizar README con despliegue piloto. | `README.md` | Completado | Documental |
| Validar build local. | `npm run build` | Completado | QA |
| Validar preview local. | `npm run preview` | Completado | QA |
| Verificar rutas y recursos PWA en preview. | Rutas SPA, manifest, service worker | Completado | HTTP 200 |
| Crear repositorio Git local. | `.git` | Pendiente manual | Operativa |
| Subir a GitHub. | Repositorio remoto | Pendiente manual | Operativa |
| Publicar en Vercel/Netlify. | URL publica | Pendiente manual | Operativa |
| Validar URL publica y PWA instalada. | Navegador/celular | Pendiente manual | QA |
