INSERT INTO users (id, name, document, email, role, status) VALUES
('usr-apr-001', 'Laura Aprendiz', '1002456789', 'aprendiz.demo@lvogs.local', 'aprendiz', 'activo'),
('usr-ins-001', 'Carlos Instructor', '79456123', 'instructor.demo@lvogs.local', 'instructor', 'activo'),
('usr-adm-001', 'Admin LVOGS', '900001', 'admin.demo@lvogs.local', 'administrador', 'activo');

INSERT INTO fichas (id, code, name, program, center, instructor_id, status) VALUES
('fic-001', '2874010', 'Ficha 2874010', 'Produccion ganadera sostenible', 'Centro Agropecuario SENA', 'usr-ins-001', 'activa');

UPDATE users SET ficha_id = 'fic-001' WHERE id = 'usr-apr-001';

INSERT INTO badges (id, name, description, rule) VALUES
('diagnosticador-agudo', 'Diagnosticador Agudo', 'Completa diagnostico y linea base.', 'Completar RAP 1'),
('planificador-eficiente', 'Planificador Eficiente', 'Completa planeacion y programacion.', 'Completar RAP 2'),
('ojo-analitico', 'Ojo Analitico', 'Interpreta indicadores ganaderos.', 'Completar RAP 3'),
('maestro-mejora', 'Maestro de la Mejora', 'Formula plan de mejoramiento.', 'Completar RAP 4'),
('ganadero-integral', 'Ganadero Integral', 'Completa las cuatro zonas RAP.', 'Completar RAP 1 a RAP 4');

INSERT INTO progress (id, user_id, zones, xp, level, last_activity) VALUES
('prg-001', 'usr-apr-001', '{"1":{"status":"completada","progress":100},"2":{"status":"completada","progress":100},"3":{"status":"en progreso","progress":45},"4":{"status":"bloqueada","progress":0}}', 520, 3, 'Indicadores calculados');

INSERT INTO evidences (id, user_id, zone_id, rap, summary, payload, status) VALUES
('ev-001', 'usr-apr-001', 1, 'RAP 1', 'Diagnostico y linea base registrados.', '{"conclusion":"Linea base lista"}', 'entregada'),
('ev-002', 'usr-apr-001', 2, 'RAP 2', 'Planeacion y programacion consolidadas.', '{"conclusion":"Planeacion lista"}', 'entregada');

INSERT INTO decision_logs (id, user_id, zone_id, scenario, decision, consequence) VALUES
('dec-001', 'usr-apr-001', 2, 'Alza del concentrado', 'Ajustar presupuesto y priorizar compras criticas.', 'Continuidad operativa sin exceder presupuesto.');

INSERT INTO user_badges (user_id, badge_id) VALUES
('usr-apr-001', 'diagnosticador-agudo'),
('usr-apr-001', 'planificador-eficiente');

INSERT INTO reports (id, user_id, title, status, payload) VALUES
('rep-001', 'usr-apr-001', 'Plan Integral de Operaciones Ganaderas Sostenibles', 'incompleto', '{"sections":2}');

INSERT INTO activity_logs (id, user_id, user_name, role, action, module, detail) VALUES
('log-001', 'usr-apr-001', 'Laura Aprendiz', 'aprendiz', 'Inicio de sesion', 'Login', 'Acceso demo correcto.'),
('log-002', 'usr-adm-001', 'Admin LVOGS', 'administrador', 'Exportacion de reporte', 'Panel Administrador', 'Reporte global demo generado.');
