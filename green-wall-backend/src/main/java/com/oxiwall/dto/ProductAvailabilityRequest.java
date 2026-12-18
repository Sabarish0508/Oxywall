package com.oxiwall.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProductAvailabilityRequest {
    @NotNull(message = "Availability flag is required")
    private Boolean available;
}
