package com.oxiwall.service.impl;

import com.oxiwall.dto.ProductRequest;
import com.oxiwall.dto.ProductResponse;
import com.oxiwall.entity.MossProduct;
import com.oxiwall.exception.ConflictException;
import com.oxiwall.exception.ResourceNotFoundException;
import com.oxiwall.repository.BookingRepository;
import com.oxiwall.repository.MossProductRepository;
import com.oxiwall.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final MossProductRepository productRepository;
    private final BookingRepository bookingRepository;

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getAvailableProducts() {
        return productRepository.findByAvailableTrueOrderByPricePerSqftAsc()
                .stream()
                .map(ProductServiceImpl::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProductsForAdmin() {
        return productRepository.findAllByOrderByIdAsc()
                .stream()
                .map(ProductServiceImpl::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long id) {
        MossProduct product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Moss product not found with id: " + id));
        return toResponse(product);
    }

    @Override
    @Transactional
    public ProductResponse createProduct(ProductRequest request) {
        String trimmedName = request.getName().trim();
        if (productRepository.existsByNameIgnoreCase(trimmedName)) {
            throw new ConflictException("A moss wall product with this name already exists");
        }

        MossProduct product = MossProduct.builder()
                .name(trimmedName)
                .description(request.getDescription().trim())
                .benefits(request.getBenefits().trim())
                .pricePerSqft(request.getPricePerSqft())
                .imageUrl(request.getImageUrl() != null ? request.getImageUrl().trim() : null)
                .available(request.getAvailable() != null ? request.getAvailable() : Boolean.TRUE)
                .build();

        return toResponse(productRepository.save(product));
    }

    @Override
    @Transactional
    public ProductResponse updateProduct(Long id, ProductRequest request) {
        MossProduct existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Moss product not found with id: " + id));

        String trimmedName = request.getName().trim();
        productRepository.findByNameIgnoreCase(trimmedName)
                .filter(other -> !other.getId().equals(id))
                .ifPresent(other -> {
                    throw new ConflictException("Another product already uses the name: " + trimmedName);
                });

        existing.setName(trimmedName);
        existing.setDescription(request.getDescription().trim());
        existing.setBenefits(request.getBenefits().trim());
        existing.setPricePerSqft(request.getPricePerSqft());
        if (request.getImageUrl() != null) {
            existing.setImageUrl(request.getImageUrl().trim());
        }
        if (request.getAvailable() != null) {
            existing.setAvailable(request.getAvailable());
        }

        return toResponse(productRepository.save(existing));
    }

    @Override
    @Transactional
    public void deleteProduct(Long id) {
        MossProduct existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Moss product not found with id: " + id));

        if (bookingRepository.existsByProductId(id)) {
            throw new ConflictException("Cannot delete product with existing bookings. Disable availability instead.");
        }
        productRepository.delete(existing);
    }

    @Override
    @Transactional
    public ProductResponse updateAvailability(Long id, boolean available) {
        MossProduct existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Moss product not found with id: " + id));
        existing.setAvailable(available);
        return toResponse(productRepository.save(existing));
    }

    public static ProductResponse toResponse(MossProduct product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .benefits(product.getBenefits())
                .pricePerSqft(product.getPricePerSqft())
                .imageUrl(product.getImageUrl())
                .available(product.getAvailable())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}
