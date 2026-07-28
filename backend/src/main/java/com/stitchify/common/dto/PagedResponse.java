package com.stitchify.common.dto;

import lombok.Getter;

import java.util.List;

/**
 * Paginated response wrapper for list endpoints.
 *
 * @param <T> the element type
 */
@Getter
public class PagedResponse<T> {

    private final List<T> content;
    private final int     page;
    private final int     size;
    private final long    totalElements;
    private final int     totalPages;
    private final boolean last;
    private final boolean first;

    public PagedResponse(org.springframework.data.domain.Page<T> page) {
        this.content       = page.getContent();
        this.page          = page.getNumber();
        this.size          = page.getSize();
        this.totalElements = page.getTotalElements();
        this.totalPages    = page.getTotalPages();
        this.last          = page.isLast();
        this.first         = page.isFirst();
    }

    public PagedResponse(List<T> content, int page, int size, long totalElements) {
        this.content       = content;
        this.page          = page;
        this.size          = size;
        this.totalElements = totalElements;
        this.totalPages    = size == 0 ? 1 : (int) Math.ceil((double) totalElements / size);
        this.last          = page >= totalPages - 1;
        this.first         = page == 0;
    }
}
