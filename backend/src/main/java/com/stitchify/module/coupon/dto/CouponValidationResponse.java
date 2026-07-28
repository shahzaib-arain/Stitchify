package com.stitchify.module.coupon.dto;

import lombok.*;

import java.math.BigDecimal;

/**
 * Coupon validation response matching frontend CartStore.couponDiscount usage.
 * Frontend expects: { valid, discountPercentage, code, message }
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CouponValidationResponse {

    private boolean    valid;
    private String     code;
    private BigDecimal discountPercentage;
    private BigDecimal maxDiscount;
    private String     message;
}
