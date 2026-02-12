package com.buses.apidebuses.infraestructura.jpa;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BusJpaRepository extends JpaRepository<BusJpaEntity, Long> {
}
