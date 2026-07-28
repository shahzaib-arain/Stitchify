package com.stitchify.module.user.dto;

import lombok.*;

import java.util.UUID;

/**
 * SavedDesign DTO matching frontend SavedDesign interface (user.ts):
 * export interface SavedDesign { id, name, productId, productName, thumbnail, layers, selectedColor, createdAt }
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SavedDesignDto {

    private UUID   id;
    private String name;
    private UUID   productId;
    private String productName;
    private String thumbnail;
    private Object layers; // AnyLayer[] parsed JSON
    private String selectedColor;
    private String createdAt;
}
