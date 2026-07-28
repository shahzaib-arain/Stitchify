package com.stitchify.module.order.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

/**
 * Order DTO matching frontend Order interface (order.ts):
 * id, orderNumber, userId, status, items, subtotal, shippingCost, discount, total,
 * shippingAddress, paymentMethod, notes, createdAt, estimatedDelivery
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDto {

    private UUID   id;
    private String orderNumber;
    private UUID   userId;
    private String status;           // pending, confirmed, processing, shipped, delivered, cancelled
    private List<OrderItemDto> items;
    private BigDecimal subtotal;
    private BigDecimal shippingCost;
    private BigDecimal discount;
    private BigDecimal total;
    private String couponCode;
    private ShippingAddressDto shippingAddress;
    private String paymentMethod;
    private String notes;
    private String adminRemarks;
    private String estimatedDelivery;
    private String createdAt;
    private String updatedAt;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ShippingAddressDto {
        private String name;
        private String phone;
        private String street;
        private String city;
        private String postalCode;
        private String country;
    }
}
