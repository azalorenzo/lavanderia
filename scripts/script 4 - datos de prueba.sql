-- Datos ficticios para una base lavanderia_bd recién creada.
BEGIN;
SET LOCAL search_path TO lavanderia;
SET LOCAL TIME ZONE 'America/Mexico_City';
SET LOCAL client_encoding TO 'UTF8';


INSERT INTO cliente (id_cliente, nombre, apellidos, telefono, correo) VALUES
    (1,  'Ana',       'López Vega',       '0000000001', 'ana.lopez@example.com'),
    (2,  'Miguel',    'Torres Luna',      '0000000002', 'miguel.torres@example.com'),
    (3,  'Valeria',   'Mora Castillo',    '0000000003', 'valeria.mora@example.com'),
    (4,  'Diego',     'Rivas Soto',       '0000000004', 'diego.rivas@example.com'),
    (5,  'Sofía',     'Cruz Mendoza',     '0000000005', 'sofia.cruz@example.com'),
    (6,  'Jorge',     'Núñez Salas',      '0000000006', 'jorge.nunez@example.com'),
    (7,  'Lucía',     'Pérez Rojas',      '0000000007', 'lucia.perez@example.com'),
    (8,  'Andrés',    'Vargas León',      '0000000008', 'andres.vargas@example.com'),
    (9,  'Mariana',   'Gómez Ruiz',       '0000000009', 'mariana.gomez@example.com'),
    (10, 'Hugo',      'Ortega Gil',       '0000000010', 'hugo.ortega@example.com'),
    (11, 'Paola',     'Reyes Campos',     '0000000011', 'paola.reyes@example.com'),
    (12, 'Daniel',    'Flores Arias',     '0000000012', 'daniel.flores@example.com'),
    (13, 'Elena',     'Jiménez Sierra',   '0000000013', 'elena.jimenez@example.com'),
    (14, 'Iván',      'Castro Román',     '0000000014', 'ivan.castro@example.com'),
    (15, 'Renata',    'Navarro Santos',   '0000000015', 'renata.navarro@example.com'),
    (16, 'Raúl',      'Silva Medina',     '0000000016', 'raul.silva@example.com'),
    (17, 'Camila',    'Delgado Solís',    '0000000017', 'camila.delgado@example.com'),
    (18, 'Mateo',     'Peña Lozano',      '0000000018', 'mateo.pena@example.com'),
    (19, 'Isabel',    'Vidal Herrera',    '0000000019', 'isabel.vidal@example.com'),
    (20, 'Fernando',  'Cortés Pineda',    '0000000020', 'fernando.cortes@example.com');

INSERT INTO empleado (id_empleado, nombre, apellidos, puesto, telefono) VALUES
    (1,  'Laura',     'Fuentes Rocha',    'Gerente',        '0000000101'),
    (2,  'Pedro',     'Ramos Ávila',      'Mostrador',      '0000000102'),
    (3,  'Adriana',   'Lara Ríos',        'Lavado',         '0000000103'),
    (4,  'Carlos',    'Mejía Cano',       'Planchado',      '0000000104'),
    (5,  'Mónica',    'Gil Estrada',      'Caja',           '0000000105'),
    (6,  'Eduardo',   'Bravo Luna',       'Recepción',      '0000000106'),
    (7,  'Nadia',     'Díaz Montero',     'Lavado',         '0000000107'),
    (8,  'Sergio',    'Vega Figueroa',    'Secado',         '0000000108'),
    (9,  'Beatriz',   'Santos Ibarra',    'Recepción',      '0000000109'),
    (10, 'Emilio',    'Cano León',        'Caja',           '0000000110'),
    (11, 'Gabriela',  'Ponce Padilla',    'Mostrador',      '0000000111'),
    (12, 'Óscar',     'Ledesma Vela',     'Lavado',         '0000000112'),
    (13, 'Claudia',   'Lucero Tapia',     'Planchado',      '0000000113'),
    (14, 'Roberto',   'Marín Castro',     'Secado',         '0000000114'),
    (15, 'Diana',     'Sosa Ramos',       'Recepción',      '0000000115'),
    (16, 'Víctor',    'Neri Sierra',      'Mantenimiento',  '0000000116'),
    (17, 'Patricia',  'Durán Palma',      'Mostrador',      '0000000117'),
    (18, 'Felipe',    'Aguilar Luna',     'Lavado',         '0000000118'),
    (19, 'Teresa',    'Maldonado Lara',   'Caja',           '0000000119'),
    (20, 'Rodrigo',   'Rosales Vega',     'Recepción',      '0000000120');

INSERT INTO rol (id_rol, nombre, descripcion) VALUES
    (1, 'gerente',  'Supervisa la operación y el personal de la lavandería.'),
    (2, 'empleado', 'Atiende clientes y registra servicios y cobros.');

INSERT INTO usuario (id_usuario, nombre_usuario, contrasena_hash, id_empleado, id_rol) VALUES
    (1, 'gerente.demo',  '$2a$12$/g3E1td9zfiUp624O4wyc.mAJPTFEF3SqSIWAcUmf0tNsYJ5KPPni',  1, 1),
    (2, 'empleado.demo', '$2a$12$X6rXtqGWkQZU0nZ0.PjoUORJGegHYcZYOdKUcKfdNvqngrLYSCf/a', 2, 2);

INSERT INTO maquina (id_maquina, capacidad_kg, tarifa_ciclo, estado_operativo) VALUES
    (1,   8,  45, 'Disponible'),
    (2,   8,  45, 'Disponible'),
    (3,   8,  45, 'Disponible'),
    (4,   9,  50, 'Disponible'),
    (5,   9,  50, 'Disponible'),
    (6,  10,  55, 'Disponible'),
    (7,  10,  55, 'Disponible'),
    (8,  10,  55, 'Disponible'),
    (9,  12,  65, 'Disponible'),
    (10, 12,  65, 'Disponible'),
    (11, 12,  65, 'Disponible'),
    (12, 14,  75, 'Disponible'),
    (13, 14,  75, 'Disponible'),
    (14, 15,  80, 'Disponible'),
    (15, 15,  80, 'Disponible'),
    (16, 16,  90, 'Disponible'),
    (17, 16,  90, 'En uso'),
    (18, 18, 100, 'En uso'),
    (19, 18, 100, 'Mantenimiento'),
    (20, 20, 110, 'Fuera de servicio');

INSERT INTO maquina_programa (id_maquina, programa)
SELECT id_maquina, 'Normal' FROM maquina
UNION ALL
SELECT id_maquina, CASE WHEN capacidad_kg < 12 THEN 'Delicado' ELSE 'Carga pesada' END
FROM maquina;

INSERT INTO producto (id_producto, tipo_producto, unidad_cobro, precio_base) VALUES
    (1,  'Ropa de color',         'kg',    28.00),
    (2,  'Ropa blanca',           'kg',    30.00),
    (3,  'Ropa delicada',         'kg',    36.00),
    (4,  'Uniforme escolar',      'juego', 65.00),
    (5,  'Camisa',                'pieza', 25.00),
    (6,  'Pantalón',              'pieza', 32.00),
    (7,  'Chamarra ligera',       'pieza', 58.00),
    (8,  'Toallas',               'kg',    29.00),
    (9,  'Sábanas individuales', 'juego', 78.00),
    (10, 'Sábanas matrimoniales','juego', 96.00),
    (11, 'Funda de almohada',     'pieza', 16.00),
    (12, 'Cobija individual',    'pieza', 85.00),
    (13, 'Cobija matrimonial',   'pieza', 115.00),
    (14, 'Edredón individual',   'pieza', 125.00),
    (15, 'Edredón matrimonial',  'pieza', 160.00),
    (16, 'Tenis de tela',         'par',   62.00),
    (17, 'Cortina ligera',        'pieza', 48.00),
    (18, 'Mantel',                'pieza', 42.00),
    (19, 'Secado adicional',      'carga', 42.00),
    (20, 'Planchado de prendas', 'carga', 95.00);

-- Los primeros 12 clientes usan ambos tipos de servicio.
INSERT INTO servicio (id_servicio, tipo, estado, fecha_entrega, observaciones, id_cliente, id_empleado) VALUES
    (1, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '1 hours 15 minutes', 'Ciclo de lavado en máquina 1', 1, 7),
    (2, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '3 hours 15 minutes', 'Ciclo de lavado en máquina 2', 2, 8),
    (3, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '5 hours 15 minutes', 'Ciclo de lavado en máquina 3', 3, 9),
    (4, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '7 hours 15 minutes', 'Ciclo de lavado en máquina 4', 4, 10),
    (5, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '9 hours 15 minutes', 'Ciclo de lavado en máquina 5', 5, 11),
    (6, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '11 hours 15 minutes', 'Ciclo de lavado en máquina 6', 6, 12),
    (7, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '13 hours 15 minutes', 'Ciclo de lavado en máquina 7', 7, 13),
    (8, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '15 hours 15 minutes', 'Ciclo de lavado en máquina 8', 8, 14),
    (9, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '17 hours 15 minutes', 'Ciclo de lavado en máquina 9', 9, 15),
    (10, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '19 hours 15 minutes', 'Ciclo de lavado en máquina 10', 10, 16),
    (11, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '21 hours 15 minutes', 'Ciclo de lavado en máquina 11', 11, 17),
    (12, 'Autoservicio', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '23 hours 15 minutes', 'Ciclo de lavado en máquina 12', 12, 18),
    (13, 'Autoservicio', 'Listo', CURRENT_TIMESTAMP - INTERVAL '25 hours 15 minutes', 'Ciclo de lavado en máquina 13', 13, 19),
    (14, 'Autoservicio', 'Listo', CURRENT_TIMESTAMP - INTERVAL '27 hours 15 minutes', 'Ciclo de lavado en máquina 14', 14, 20),
    (15, 'Autoservicio', 'Listo', CURRENT_TIMESTAMP - INTERVAL '29 hours 15 minutes', 'Ciclo de lavado en máquina 15', 15, 1),
    (16, 'Autoservicio', 'Listo', CURRENT_TIMESTAMP - INTERVAL '31 hours 15 minutes', 'Ciclo de lavado en máquina 16', 16, 2),
    (17, 'Autoservicio', 'En proceso', CURRENT_TIMESTAMP + INTERVAL '25 minutes', 'Ciclo de lavado en máquina 17', 17, 3),
    (18, 'Autoservicio', 'En proceso', CURRENT_TIMESTAMP + INTERVAL '25 minutes', 'Ciclo de lavado en máquina 18', 18, 4),
    (19, 'Autoservicio', 'Listo', CURRENT_TIMESTAMP - INTERVAL '37 hours 15 minutes', 'Ciclo de lavado en máquina 19', 19, 5),
    (20, 'Autoservicio', 'Listo', CURRENT_TIMESTAMP - INTERVAL '39 hours 15 minutes', 'Ciclo de lavado en máquina 20', 20, 6);

INSERT INTO servicio (id_servicio, tipo, estado, fecha_entrega, observaciones, id_cliente, id_empleado) VALUES
    (21, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '2 hours', 'Detalle del encargo: Ropa de color', 1, 13),
    (22, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '4 hours', 'Detalle del encargo: Ropa blanca', 2, 14),
    (23, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '6 hours', 'Detalle del encargo: Ropa delicada', 3, 15),
    (24, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '8 hours', 'Detalle del encargo: Uniforme escolar', 4, 16),
    (25, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '10 hours', 'Detalle del encargo: Camisa', 5, 17),
    (26, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '12 hours', 'Detalle del encargo: Pantalón', 6, 18),
    (27, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '14 hours', 'Detalle del encargo: Chamarra ligera', 7, 19),
    (28, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '16 hours', 'Detalle del encargo: Toallas', 8, 20),
    (29, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '18 hours', 'Detalle del encargo: Sábanas individuales', 9, 1),
    (30, 'Por encargo', 'Entregado', CURRENT_TIMESTAMP - INTERVAL '20 hours', 'Detalle del encargo: Sábanas matrimoniales', 10, 2),
    (31, 'Por encargo', 'Listo', CURRENT_TIMESTAMP - INTERVAL '22 hours', 'Detalle del encargo: Funda de almohada', 11, 3),
    (32, 'Por encargo', 'Listo', CURRENT_TIMESTAMP - INTERVAL '24 hours', 'Detalle del encargo: Cobija individual', 12, 4),
    (33, 'Por encargo', 'Listo', CURRENT_TIMESTAMP - INTERVAL '26 hours', 'Detalle del encargo: Cobija matrimonial', 1, 5),
    (34, 'Por encargo', 'Listo', CURRENT_TIMESTAMP - INTERVAL '28 hours', 'Detalle del encargo: Edredón individual', 2, 6),
    (35, 'Por encargo', 'En proceso', CURRENT_TIMESTAMP + INTERVAL '3 hours', 'Detalle del encargo: Edredón matrimonial', 3, 7),
    (36, 'Por encargo', 'En proceso', CURRENT_TIMESTAMP + INTERVAL '6 hours', 'Detalle del encargo: Tenis de tela', 4, 8),
    (37, 'Por encargo', 'En proceso', CURRENT_TIMESTAMP + INTERVAL '9 hours', 'Detalle del encargo: Cortina ligera', 5, 9),
    (38, 'Por encargo', 'Pendiente', CURRENT_TIMESTAMP + INTERVAL '12 hours', 'Detalle del encargo: Mantel', 6, 10),
    (39, 'Por encargo', 'Pendiente', CURRENT_TIMESTAMP + INTERVAL '15 hours', 'Detalle del encargo: Secado adicional', 7, 11),
    (40, 'Por encargo', 'Pendiente', CURRENT_TIMESTAMP + INTERVAL '18 hours', 'Detalle del encargo: Planchado de prendas', 8, 12),
    (41, 'Por encargo', 'Cancelado', NULL, 'El cliente canceló antes de entregar las prendas.', 20, 2);

INSERT INTO servicio_maquina (id_servicio, id_maquina, inicio, fin, tarifa_aplicada) VALUES
    (1, 1, CURRENT_TIMESTAMP - INTERVAL '2 hours', CURRENT_TIMESTAMP - INTERVAL '1 hours 15 minutes', 45.00),
    (2, 2, CURRENT_TIMESTAMP - INTERVAL '4 hours', CURRENT_TIMESTAMP - INTERVAL '3 hours 15 minutes', 45.00),
    (3, 3, CURRENT_TIMESTAMP - INTERVAL '6 hours', CURRENT_TIMESTAMP - INTERVAL '5 hours 15 minutes', 45.00),
    (4, 4, CURRENT_TIMESTAMP - INTERVAL '8 hours', CURRENT_TIMESTAMP - INTERVAL '7 hours 15 minutes', 50.00),
    (5, 5, CURRENT_TIMESTAMP - INTERVAL '10 hours', CURRENT_TIMESTAMP - INTERVAL '9 hours 15 minutes', 50.00),
    (6, 6, CURRENT_TIMESTAMP - INTERVAL '12 hours', CURRENT_TIMESTAMP - INTERVAL '11 hours 15 minutes', 55.00),
    (7, 7, CURRENT_TIMESTAMP - INTERVAL '14 hours', CURRENT_TIMESTAMP - INTERVAL '13 hours 15 minutes', 55.00),
    (8, 8, CURRENT_TIMESTAMP - INTERVAL '16 hours', CURRENT_TIMESTAMP - INTERVAL '15 hours 15 minutes', 55.00),
    (9, 9, CURRENT_TIMESTAMP - INTERVAL '18 hours', CURRENT_TIMESTAMP - INTERVAL '17 hours 15 minutes', 65.00),
    (10, 10, CURRENT_TIMESTAMP - INTERVAL '20 hours', CURRENT_TIMESTAMP - INTERVAL '19 hours 15 minutes', 65.00),
    (11, 11, CURRENT_TIMESTAMP - INTERVAL '22 hours', CURRENT_TIMESTAMP - INTERVAL '21 hours 15 minutes', 65.00),
    (12, 12, CURRENT_TIMESTAMP - INTERVAL '24 hours', CURRENT_TIMESTAMP - INTERVAL '23 hours 15 minutes', 75.00),
    (13, 13, CURRENT_TIMESTAMP - INTERVAL '26 hours', CURRENT_TIMESTAMP - INTERVAL '25 hours 15 minutes', 75.00),
    (14, 14, CURRENT_TIMESTAMP - INTERVAL '28 hours', CURRENT_TIMESTAMP - INTERVAL '27 hours 15 minutes', 80.00),
    (15, 15, CURRENT_TIMESTAMP - INTERVAL '30 hours', CURRENT_TIMESTAMP - INTERVAL '29 hours 15 minutes', 80.00),
    (16, 16, CURRENT_TIMESTAMP - INTERVAL '32 hours', CURRENT_TIMESTAMP - INTERVAL '31 hours 15 minutes', 90.00),
    (17, 17, CURRENT_TIMESTAMP - INTERVAL '20 minutes', NULL, 90.00),
    (18, 18, CURRENT_TIMESTAMP - INTERVAL '20 minutes', NULL, 100.00),
    (19, 19, CURRENT_TIMESTAMP - INTERVAL '38 hours', CURRENT_TIMESTAMP - INTERVAL '37 hours 15 minutes', 100.00),
    (20, 20, CURRENT_TIMESTAMP - INTERVAL '40 hours', CURRENT_TIMESTAMP - INTERVAL '39 hours 15 minutes', 110.00);

INSERT INTO servicio_producto (id_servicio, id_producto, cantidad, precio_aplicado) VALUES
    (21, 1, 4.50, 28.00),
    (22, 2, 5.50, 30.00),
    (23, 3, 6.50, 36.00),
    (24, 4, 2.00, 65.00),
    (25, 5, 3.00, 25.00),
    (26, 6, 1.00, 32.00),
    (27, 7, 2.00, 58.00),
    (28, 8, 5.50, 29.00),
    (29, 9, 1.00, 78.00),
    (30, 10, 2.00, 96.00),
    (31, 11, 3.00, 16.00),
    (32, 12, 1.00, 85.00),
    (33, 13, 2.00, 115.00),
    (34, 14, 3.00, 125.00),
    (35, 15, 1.00, 160.00),
    (36, 16, 2.00, 62.00),
    (37, 17, 3.00, 48.00),
    (38, 18, 1.00, 42.00),
    (39, 19, 2.00, 42.00),
    (40, 20, 3.00, 95.00);

-- Se registran 12 cobros de hoy y 8 de ayer.
INSERT INTO pago (id_pago, fecha_pago, metodo_pago, monto, id_servicio, id_cliente) VALUES
    (1, CURRENT_TIMESTAMP, 'Tarjeta', 45.00, 1, 1),
    (2, CURRENT_TIMESTAMP, 'Transferencia', 45.00, 2, 2),
    (3, CURRENT_TIMESTAMP, 'Efectivo', 45.00, 3, 3),
    (4, CURRENT_TIMESTAMP, 'Tarjeta', 50.00, 4, 4),
    (5, CURRENT_TIMESTAMP, 'Transferencia', 50.00, 5, 5),
    (6, CURRENT_TIMESTAMP, 'Efectivo', 55.00, 6, 6),
    (7, CURRENT_TIMESTAMP, 'Tarjeta', 55.00, 7, 7),
    (8, CURRENT_TIMESTAMP, 'Transferencia', 55.00, 8, 8),
    (9, CURRENT_TIMESTAMP, 'Efectivo', 65.00, 9, 9),
    (10, CURRENT_TIMESTAMP, 'Tarjeta', 65.00, 10, 10),
    (11, CURRENT_TIMESTAMP, 'Transferencia', 126.00, 21, 1),
    (12, CURRENT_TIMESTAMP, 'Efectivo', 165.00, 22, 2),
    (13, CURRENT_DATE - 1 + TIME '08:45', 'Tarjeta', 234.00, 23, 3),
    (14, CURRENT_DATE - 1 + TIME '09:30', 'Transferencia', 130.00, 24, 4),
    (15, CURRENT_DATE - 1 + TIME '10:15', 'Efectivo', 75.00, 25, 5),
    (16, CURRENT_DATE - 1 + TIME '11:00', 'Tarjeta', 32.00, 26, 6),
    (17, CURRENT_DATE - 1 + TIME '11:45', 'Transferencia', 116.00, 27, 7),
    (18, CURRENT_DATE - 1 + TIME '12:30', 'Efectivo', 159.50, 28, 8),
    (19, CURRENT_DATE - 1 + TIME '13:15', 'Tarjeta', 78.00, 29, 9),
    (20, CURRENT_DATE - 1 + TIME '14:00', 'Transferencia', 192.00, 30, 10);

-- Dejar las secuencias listas para insertar nuevos registros sin indicar ID.
ALTER SEQUENCE cliente_id_cliente_seq RESTART WITH 21;
ALTER SEQUENCE empleado_id_empleado_seq RESTART WITH 21;
ALTER SEQUENCE rol_id_rol_seq RESTART WITH 3;
ALTER SEQUENCE usuario_id_usuario_seq RESTART WITH 3;
ALTER SEQUENCE maquina_id_maquina_seq RESTART WITH 21;
ALTER SEQUENCE producto_id_producto_seq RESTART WITH 21;
ALTER SEQUENCE servicio_id_servicio_seq RESTART WITH 42;
ALTER SEQUENCE pago_id_pago_seq RESTART WITH 21;

COMMIT;
