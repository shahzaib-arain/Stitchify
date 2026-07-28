package com.stitchify.module.coupon.service;

import com.stitchify.module.coupon.domain.CouponEntity;
import com.stitchify.module.coupon.dto.CouponValidationResponse;
import com.stitchify.module.coupon.repository.CouponRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class CouponService {

    private final CouponRepository couponRepository;

    @Transactional(readOnly = true)
    public CouponValidationResponse validate(String code, BigDecimal cartTotal) {
        Optional<CouponEntity> optional = couponRepository.findByCodeIgnoreCaseAndActiveTrue(code);

        if (optional.isEmpty()) {
            return CouponValidationResponse.builder()
                    .valid(false)
                    .code(code)
                    .message("Coupon code is invalid or has expired.")
                    .build();
        }

        CouponEntity coupon = optional.get();

        // Check expiry
        if (coupon.getExpiresAt() != null && coupon.getExpiresAt().isBefore(Instant.now())) {
            return CouponValidationResponse.builder()
                    .valid(false).code(code)
                    .message("This coupon has expired.")
                    .build();
        }

        // Check usage limit
        if (coupon.getUsageLimit() != null && coupon.getUsageCount() >= coupon.getUsageLimit()) {
            return CouponValidationResponse.builder()
                    .valid(false).code(code)
                    .message("This coupon has reached its usage limit.")
                    .build();
        }

        // Check minimum order value
        if (cartTotal != null && cartTotal.compareTo(coupon.getMinOrderValue()) < 0) {
            return CouponValidationResponse.builder()
                    .valid(false).code(code)
                    .message(String.format("Minimum order amount of PKR %.0f required for this coupon.",
                            coupon.getMinOrderValue()))
                    .build();
        }

        return CouponValidationResponse.builder()
                .valid(true)
                .code(coupon.getCode())
                .discountPercentage(coupon.getDiscountPercentage())
                .maxDiscount(coupon.getMaxDiscount())
                .message(String.format("Coupon applied! You get %.0f%% off.", coupon.getDiscountPercentage()))
                .build();
    }

    @Transactional
    public void incrementUsage(String code) {
        couponRepository.findByCodeIgnoreCase(code).ifPresent(coupon -> {
            coupon.setUsageCount(coupon.getUsageCount() + 1);
            couponRepository.save(coupon);
        });
    }
}
