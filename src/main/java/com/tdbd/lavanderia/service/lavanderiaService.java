package com.tdbd.lavanderia.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class lavanderiaService {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String, Object>> obtenerProductos(){
        String sql = "SELECT * FROM lavanderia.cliente LIMIT ?";
        return jdbcTemplate.queryForList(sql, 10);
    }

    // Rúbrica 4.1. UNION ALL reúne los cargos de máquinas y productos para calcular el importe por servicio.
    public List<Map<String, Object>> obtenerServicios() {
        String sql = """
                SELECT s.id_servicio, CONCAT_WS(' ', c.nombre, c.apellidos) AS cliente,
                       s.tipo, s.estado, s.observaciones, s.fecha_entrega,
                       COALESCE(cargos.total, 0) AS total
                FROM lavanderia.servicio s
                LEFT JOIN lavanderia.cliente c ON c.id_cliente = s.id_cliente
                LEFT JOIN (
                    SELECT id_servicio, 'Autoservicio' AS tipo, SUM(tarifa_aplicada) AS total
                    FROM lavanderia.servicio_maquina
                    GROUP BY id_servicio
                    UNION ALL
                    SELECT id_servicio, 'Por encargo', SUM(cantidad * precio_aplicado)
                    FROM lavanderia.servicio_producto
                    GROUP BY id_servicio
                ) AS cargos ON cargos.id_servicio = s.id_servicio AND cargos.tipo = s.tipo
                ORDER BY s.id_servicio DESC
                """;
        return jdbcTemplate.queryForList(sql);
    }

    public List<Map<String, Object>> obtenerClientes() {
        String sql = """
                SELECT id_cliente, nombre, apellidos, correo
                FROM lavanderia.cliente
                ORDER BY apellidos, nombre, id_cliente
                """;
        return jdbcTemplate.queryForList(sql);
    }

    // Rúbrica 4.2. INTERSECT encuentra clientes con autoservicio y servicio por encargo.
    public List<Map<String, Object>> obtenerClientesConAmbosTipos() {
        String sql = """
                SELECT c.id_cliente, c.nombre, c.apellidos, c.correo
                FROM lavanderia.cliente c
                JOIN (
                    SELECT id_cliente
                    FROM lavanderia.servicio
                    WHERE tipo = ? AND estado <> ? AND id_cliente IS NOT NULL
                    INTERSECT
                    SELECT id_cliente
                    FROM lavanderia.servicio
                    WHERE tipo = ? AND estado <> ? AND id_cliente IS NOT NULL
                ) AS clientes_con_ambos ON clientes_con_ambos.id_cliente = c.id_cliente
                ORDER BY c.apellidos, c.nombre, c.id_cliente
                """;
        return jdbcTemplate.queryForList(sql, "Autoservicio", "Cancelado", "Por encargo", "Cancelado");
    }

    public List<Map<String, Object>> obtenerPagosDeHoy() {
        String sql = """
                SELECT p.id_pago, p.id_servicio, p.metodo_pago, p.monto, p.fecha_pago
                FROM lavanderia.pago p
                WHERE DATE(p.fecha_pago AT TIME ZONE 'America/Mexico_City') =
                      DATE(CURRENT_TIMESTAMP AT TIME ZONE 'America/Mexico_City')
                ORDER BY p.fecha_pago DESC, p.id_pago DESC
                """;
        return jdbcTemplate.queryForList(sql);
    }

    // Rúbrica 4.3. EXCEPT identifica servicios no cancelados que aún no tienen un pago registrado.
    public List<Map<String, Object>> obtenerServiciosSinPago() {
        String sql = """
                SELECT s.id_servicio, s.tipo, s.estado
                FROM lavanderia.servicio s
                JOIN (
                    SELECT id_servicio
                    FROM lavanderia.servicio
                    WHERE estado <> ?
                    EXCEPT
                    SELECT id_servicio
                    FROM lavanderia.pago
                ) AS servicios_sin_pago ON servicios_sin_pago.id_servicio = s.id_servicio
                ORDER BY s.id_servicio DESC
                """;
        return jdbcTemplate.queryForList(sql, "Cancelado");
    }

}
