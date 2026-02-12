package com.buses.apidebuses.aplicacion;
import com.buses.apidebuses.dominio.Bus;
import com.buses.apidebuses.dominio.ports.BusRepositoryPort;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BusService {
    private final BusRepositoryPort busRepository;

    public BusService(BusRepositoryPort busRepository) {
        this.busRepository = busRepository;
    }

    public List<Bus> listarBuses(int page, int size) {
        return busRepository.findAll(page, size);
    }

    public long contarBuses() {
        return busRepository.count();
    }

    public Bus obtenerBus(Long id) {
        return busRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Bus no encontrado"));
    }
}