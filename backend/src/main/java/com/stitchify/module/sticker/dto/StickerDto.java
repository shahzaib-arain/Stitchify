package com.stitchify.module.sticker.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.util.List;
import java.util.UUID;

/**
 * Sticker DTO matching frontend Design interface (design.ts):
 * export interface Design { id, name, category, imageUrl, previewUrl, tags, isPremium, usageCount, createdAt }
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StickerDto {

    private UUID   id;
    private String name;
    private String category;    // DesignCategory from frontend
    private String imageUrl;
    private String previewUrl;
    private List<String> tags;

    @JsonProperty("isPremium")
    private boolean isPremium;

    private int    usageCount;
    private String createdAt;
}
