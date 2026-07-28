package com.stitchify.module.order.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.*;

import java.math.BigDecimal;
import java.util.List;

/**
 * Checkout request body matching frontend CheckoutClient onSubmit() call.
 * Matches the Zod schema: name, phone, email, street, city, postalCode, country, notes.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateOrderRequest {

    // ── Contact ──────────────────────────────────────────────────
    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Phone is required")
    private String phone;

    private String email;

    // ── Shipping Address ─────────────────────────────────────────
    @NotBlank(message = "Street address is required")
    private String street;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "Postal code is required")
    private String postalCode;

    @NotBlank(message = "Country is required")
    private String country;

    // ── Order ────────────────────────────────────────────────────
    @NotEmpty(message = "Cart must not be empty")
    @Valid
    private List<OrderItemRequest> items;

    private BigDecimal subtotal;
    private BigDecimal shippingCost;
    private BigDecimal discount;
    private BigDecimal total;

    private String couponCode;
    private String paymentMethod; // "cod"
    private String notes;
}
