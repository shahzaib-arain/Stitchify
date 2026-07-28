package com.stitchify.module.product.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductColorDto {

    private String name;
    private String hex;
    private Integer stock;
}
