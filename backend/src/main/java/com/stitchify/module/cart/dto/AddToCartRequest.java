package com.stitchify.module.cart.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddToCartRequest {

    @NotNull(message = "Product ID is required")
    private UUID productId;

    @NotBlank(message = "Size is required")
    private String size;

    @NotBlank(message = "Color name is required")
    private String color;

    private String colorHex;

    @Min(value = 1, message = "Quantity must be at least 1")
    @Builder.Default
    private int quantity = 1;

    private BigDecimal unitPrice;
    private Object customization; // { hasCustomization, layers, previewImage }
    private String sessionId;     // optional session id for guest users
}
