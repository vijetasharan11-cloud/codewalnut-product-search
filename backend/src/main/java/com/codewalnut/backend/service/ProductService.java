
package com.codewalnut.backend.service;

import com.codewalnut.backend.dto.ProductResponse;
import com.codewalnut.backend.dto.ProductSearchResponse;
import com.codewalnut.backend.model.Product;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;

@Service
public class ProductService {

    private final MongoTemplate mongoTemplate;

    public ProductService(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    public ProductSearchResponse searchProducts(
            String q, String category, int page, int size) {

        String normalizedQuery = q == null
                ? ""
                : q.trim().toLowerCase(Locale.ROOT);

        if (normalizedQuery.length() > 80) {
            throw new IllegalArgumentException("Search query cannot exceed 80 characters");
        }

        if (page < 0 || page > 1000) {
            throw new IllegalArgumentException("Page must be between 0 and 1000");
        }

        if (size < 1 || size > 100) {
            throw new IllegalArgumentException("Size must be between 1 and 100");
        }

        Query query = new Query();
        query.addCriteria(Criteria.where("active").is(true));

        if (!normalizedQuery.isEmpty()) {
            query.addCriteria(
                    Criteria.where("nameKey")
                            .regex("^" + Pattern.quote(normalizedQuery))
            );
        }

        if (category != null && !category.isBlank()) {
            String normalizedCategory = category.trim();

            if (!List.of("TOOLS", "OFFICE", "ELECTRONICS")
                    .contains(normalizedCategory)) {
                throw new IllegalArgumentException("Invalid category");
            }

            query.addCriteria(Criteria.where("category").is(normalizedCategory));
        }

        long total = mongoTemplate.count(query, Product.class);

        query.with(Sort.by(
                Sort.Order.asc("nameKey"),
                Sort.Order.asc("_id")
        ));

        query.skip((long) page * size);
        query.limit(size);

        List<ProductResponse> items = mongoTemplate.find(query, Product.class)
                .stream()
                .map(product -> new ProductResponse(
                        product.getId(),
                        product.getName(),
                        product.getCategory(),
                        product.getPriceCents()
                ))
                .toList();

        int totalPages = total == 0
                ? 0
                : (int) Math.ceil((double) total / size);

        return new ProductSearchResponse(
                items, page, size, total, totalPages
        );
    }
}
