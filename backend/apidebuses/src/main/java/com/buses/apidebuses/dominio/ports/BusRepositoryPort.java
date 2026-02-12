package com.buses.apidebuses.dominio.ports;

import com.buses.apidebuses.dominio.Bus;

import java.util.List;
import java.util.Optional;

public interface BusRepositoryPort {
    List<Bus> findAll(int page, int size);
    Optional<Bus> findById(Long id);
    long count();
}