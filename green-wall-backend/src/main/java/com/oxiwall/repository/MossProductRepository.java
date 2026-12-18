package com.oxiwall.repository;

import com.oxiwall.entity.MossProduct;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MossProductRepository extends JpaRepository<MossProduct, Long> {
    List<MossProduct> findByAvailableTrueOrderByPricePerSqftAsc();
    List<MossProduct> findAllByOrderByIdAsc();
    Optional<MossProduct> findByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCase(String name);
}
