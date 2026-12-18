package com.oxiwall.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductRequest {

    @NotBlank(message = "Product name is required")
    @Size(max = 150, message = "Product name must not exceed 150 characters")
    private String name;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Benefits are required")
    private String benefits;

    @NotNull(message = "Price per sq.ft. is required")
    @DecimalMin(value = "1.00", message = "Price per sq.ft. must be at least 1.00")
    @DecimalMax(value = "100000.00", message = "Price per sq.ft. is unreasonably high")
    private BigDecimal pricePerSqft;

    @Size(max = 500, message = "Image URL must not exceed 500 characters")
    private String imageUrl;

    private Boolean available = Boolean.TRUE;
}
