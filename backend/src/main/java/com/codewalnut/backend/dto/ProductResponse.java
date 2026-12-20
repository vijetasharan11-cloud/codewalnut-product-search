package com.codewalnut.backend.dto;

public class ProductResponse {
    private String id;
    private String name;
    private String category;
    private Integer priceCents;

    public ProductResponse() {
    }

    public ProductResponse(String id, String name, String category, Integer priceCents) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.priceCents = priceCents;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCategory() {
        return category;
    }

    public Integer getPriceCents() {
        return priceCents;
    }
}

