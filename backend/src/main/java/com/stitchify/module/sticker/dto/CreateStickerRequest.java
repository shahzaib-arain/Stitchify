package com.stitchify.module.sticker.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateStickerRequest {

    @NotBlank(message = "Sticker name is required")
    private String name;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Image URL is required")
    private String imageUrl;

    private String previewUrl;
    private List<String> tags;
    private Boolean isPremium;
}
