-- Ejecutar en lavanderia_bd si la tabla se creó con una versión anterior del script 3.
ALTER TABLE lavanderia.empleado DROP COLUMN IF EXISTS puesto;
