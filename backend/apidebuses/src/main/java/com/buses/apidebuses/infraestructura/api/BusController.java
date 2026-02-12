package com.buses.apidebuses.infraestructura.api;

import com.buses.apidebuses.aplicacion.BusService;
import com.buses.apidebuses.dominio.Bus;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/")
public class BusController {

    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }


    @GetMapping()
    public String Welcome() {
        return "Bienvenido";
    }


    @GetMapping("/bus")
    public List<Bus> getAllBuses(@RequestParam(defaultValue = "0") int page,
                                 @RequestParam(defaultValue = "50") int size) {
        return busService.listarBuses(page, size);
    }

    @GetMapping("/bus/count")
    public Map<String, Long> getBusCount() {
        long total = busService.contarBuses(); // usamos el servicio
        Map<String, Long> response = new HashMap<>();
        response.put("totalElements", total);
        return response;
    }

    @GetMapping("/bus/{id}")
    public Bus getBusById(@PathVariable Long id) {
        return busService.obtenerBus(id);
    }
}
