package com.codewalnut.backend.dto;

import java.util.List;

public class ProductSearchResponse {
    private List<ProductResponse> items;
    private int page;
    private int size;
    private long total;
    private int totalPages;

    public ProductSearchResponse(List<ProductResponse> items, int page,
                                 int size, long total, int totalPages) {
        this.items = items;
        this.page = page;
        this.size = size;
        this.total = total;
        this.totalPages = totalPages;
    }

    public List<ProductResponse> getItems() {
        return items;
    }

    public int getPage() {
        return page;
    }

    public int getSize() {
        return size;
    }

    public long getTotal() {
        return total;
    }

    public int getTotalPages() {
        return totalPages;
    }
}
