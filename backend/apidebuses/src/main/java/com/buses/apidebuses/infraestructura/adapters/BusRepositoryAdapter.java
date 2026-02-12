package com.buses.apidebuses.infraestructura.adapters;
import com.buses.apidebuses.dominio.Bus;
import com.buses.apidebuses.dominio.Marca;
import com.buses.apidebuses.dominio.ports.BusRepositoryPort;

import com.buses.apidebuses.infraestructura.jpa.BusJpaEntity;
import com.buses.apidebuses.infraestructura.jpa.BusJpaRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Optional;

@Component
public class BusRepositoryAdapter implements BusRepositoryPort {

    private final BusJpaRepository busJpaRepository;

    public BusRepositoryAdapter(BusJpaRepository busJpaRepository) {
        this.busJpaRepository = busJpaRepository;
    }

    @Override
    public List<Bus> findAll(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return busJpaRepository.findAll(pageable)
                .stream()
                .map(this::mapToDomain)
                .toList();
    }

    @Override
    public Optional<Bus> findById(Long id) {
        return busJpaRepository.findById(id).map(this::mapToDomain);
    }

    @Override
    public long count() {
        return busJpaRepository.count();
    }
    private Bus mapToDomain(BusJpaEntity entity) {
        Bus bus = new Bus();
        bus.setId(entity.getId());
        bus.setNumeroBus(entity.getNumeroBus());
        bus.setPlaca(entity.getPlaca());
        bus.setCaracteristicas(entity.getCaracteristicas());
        bus.setActivo(entity.isActivo());
        bus.setFechaCreacion(entity.getFechaCreacion());

        Marca marca = new Marca();
        marca.setId(entity.getMarca().getId());
        marca.setNombre(entity.getMarca().getNombre());

        bus.setMarca(marca);
        return bus;
    }
}
