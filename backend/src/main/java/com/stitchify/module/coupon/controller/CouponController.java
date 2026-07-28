package com.stitchify.module.coupon.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.coupon.dto.CouponValidationResponse;
import com.stitchify.module.coupon.service.CouponService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/v1/coupons")
@RequiredArgsConstructor
@Tag(name = "Coupons", description = "Coupon code validation for cart discounts")
public class CouponController {

    private final CouponService couponService;

    @GetMapping("/{code}/validate")
    @Operation(summary = "Validate a coupon code against cart total")
    public ResponseEntity<ApiResponse<CouponValidationResponse>> validate(
            @PathVariable String code,
            @RequestParam(required = false) BigDecimal cartTotal) {
        CouponValidationResponse result = couponService.validate(code, cartTotal);
        return ResponseEntity.ok(ApiResponse.success(result));
    }
}
