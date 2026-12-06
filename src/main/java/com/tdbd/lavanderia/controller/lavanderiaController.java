package com.tdbd.lavanderia.controller;

import com.tdbd.lavanderia.service.lavanderiaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class lavanderiaController {

    @Autowired
    private lavanderiaService service;

    @GetMapping("/productos")
    public ResponseEntity<List<Map<String, Object>>> listarProductos(){
        List<Map<String, Object>> productos = service.obtenerProductos();
        return ResponseEntity.ok(productos);
    }

    @GetMapping("/servicios")
    public List<Map<String, Object>> listarServicios() {
        return service.obtenerServicios();
    }

    @GetMapping("/clientes")
    public List<Map<String, Object>> listarClientes() {
        return service.obtenerClientes();
    }

    @GetMapping({"/clientes/ambos-tipos", "/reportes/clientes-ambos-tipos"})
    public List<Map<String, Object>> listarClientesConAmbosTipos() {
        return service.obtenerClientesConAmbosTipos();
    }

    @GetMapping("/pagos")
    public List<Map<String, Object>> listarPagosDeHoy() {
        return service.obtenerPagosDeHoy();
    }

    @GetMapping({"/pagos/servicios-sin-pago", "/reportes/servicios-sin-pago"})
    public List<Map<String, Object>> listarServiciosSinPago() {
        return service.obtenerServiciosSinPago();
    }

}

