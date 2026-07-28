package com.stitchify.module.product.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DesignAreaDto {

    private String id;
    private String label;
    private Double width;
    private Double height;
    private Position position;
    private UvRegion uvRegion;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Position {
        private double x;
        private double y;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UvRegion {
        private double x;
        private double y;
        private double width;
        private double height;
    }
}
