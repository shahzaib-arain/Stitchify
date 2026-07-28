package com.stitchify.module.order.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Matches frontend CartItem.customization shape:
 * { hasCustomization, layers, previewImage }
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemRequest {

    private UUID   productId;
    private String productName;
    private String productSlug;
    private String size;
    private String color;     // color name
    private String colorHex;  // color hex code
    private int    quantity;
    private BigDecimal unitPrice;
    private Object customization; // { hasCustomization, layers, previewImage }
}
