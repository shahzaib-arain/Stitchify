package com.stitchify.module.product.dto;

import lombok.*;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductReviewDto {

    private UUID   id;
    private UUID   userId;
    private String userName;
    private String userAvatar;
    private int    rating; // 1-5
    private String comment;
    private String createdAt;
    private boolean verified;
}
