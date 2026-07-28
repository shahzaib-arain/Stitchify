package com.stitchify.module.coupon.repository;

import com.stitchify.module.coupon.domain.CouponEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CouponRepository extends JpaRepository<CouponEntity, UUID> {

    Optional<CouponEntity> findByCodeIgnoreCaseAndActiveTrue(String code);

    Optional<CouponEntity> findByCodeIgnoreCase(String code);
}
