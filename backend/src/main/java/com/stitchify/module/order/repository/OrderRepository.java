package com.stitchify.module.order.repository;

import com.stitchify.module.order.domain.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrderRepository extends JpaRepository<OrderEntity, UUID> {

    Optional<OrderEntity> findByOrderNumber(String orderNumber);

    List<OrderEntity> findByUserIdOrderByCreatedAtDesc(UUID userId);

    List<OrderEntity> findAllByOrderByCreatedAtDesc();

    List<OrderEntity> findByStatusOrderByCreatedAtDesc(String status);

    @Query("SELECT COALESCE(SUM(o.total), 0) FROM OrderEntity o WHERE o.status != 'cancelled'")
    BigDecimal calculateTotalRevenue();

    long countByStatus(String status);
}
