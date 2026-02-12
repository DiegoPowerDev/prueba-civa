package com.buses.apidebuses.infraestructura.jpa;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "buses")
public class BusJpaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String numeroBus;
    private String placa;
    private String caracteristicas;
    private boolean activo;
    private LocalDateTime fechaCreacion;

    @ManyToOne
    @JoinColumn(name = "marca_id")
    private MarcaJpaEntity marca;

    @PrePersist
    protected void onCreate() {
        fechaCreacion = LocalDateTime.now();
    }
}
