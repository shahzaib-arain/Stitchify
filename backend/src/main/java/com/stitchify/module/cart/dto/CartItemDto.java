package com.stitchify.module.cart.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemDto {

    private UUID   id;
    private UUID   productId;
    private String productName;
    private String productSlug;
    private String size;
    private String color;     // color name
    private String colorHex;
    private int    quantity;
    private BigDecimal unitPrice;
    private Object customization; // { hasCustomization, layers, previewImage }
}
