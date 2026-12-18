package com.oxiwall.repository;

import com.oxiwall.entity.Booking;
import com.oxiwall.enums.BookingStatus;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @EntityGraph(attributePaths = {"customer", "product"})
    List<Booking> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    @EntityGraph(attributePaths = {"customer", "product"})
    List<Booking> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = {"customer", "product"})
    List<Booking> findByStatusOrderByCreatedAtDesc(BookingStatus status);

    @EntityGraph(attributePaths = {"customer", "product"})
    Optional<Booking> findWithDetailsById(Long id);

    long countByStatus(BookingStatus status);

    boolean existsByProductId(Long productId);
}
