package com.oxiwall.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CalculatorRequest {

    @NotNull(message = "Product ID is required")
    private Long productId;

    @NotNull(message = "Wall width is required")
    @DecimalMin(value = "1.0", message = "Wall width must be at least 1 foot")
    @DecimalMax(value = "500.0", message = "Wall width must not exceed 500 feet")
    private BigDecimal width;

    @NotNull(message = "Wall height is required")
    @DecimalMin(value = "1.0", message = "Wall height must be at least 1 foot")
    @DecimalMax(value = "500.0", message = "Wall height must not exceed 500 feet")
    private BigDecimal height;

    private String setting = "residential";
}
