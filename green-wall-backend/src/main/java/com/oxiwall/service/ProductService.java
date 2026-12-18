package com.oxiwall.service;

import com.oxiwall.dto.ProductRequest;
import com.oxiwall.dto.ProductResponse;

import java.util.List;

public interface ProductService {
    List<ProductResponse> getAvailableProducts();
    List<ProductResponse> getAllProductsForAdmin();
    ProductResponse getProductById(Long id);
    ProductResponse createProduct(ProductRequest request);
    ProductResponse updateProduct(Long id, ProductRequest request);
    void deleteProduct(Long id);
    ProductResponse updateAvailability(Long id, boolean available);
}
