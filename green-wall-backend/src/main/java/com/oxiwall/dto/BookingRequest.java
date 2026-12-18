package com.oxiwall.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class BookingRequest {

    @NotNull(message = "Please select a moss wall product")
    private Long productId;

    @NotNull(message = "Wall width is required")
    @DecimalMin(value = "1.0", message = "Wall width must be at least 1 foot")
    @DecimalMax(value = "500.0", message = "Wall width must not exceed 500 feet")
    private BigDecimal wallWidth;

    @NotNull(message = "Wall height is required")
    @DecimalMin(value = "1.0", message = "Wall height must be at least 1 foot")
    @DecimalMax(value = "500.0", message = "Wall height must not exceed 500 feet")
    private BigDecimal wallHeight;

    @NotBlank(message = "Installation address is required")
    @Size(max = 500, message = "Installation address must not exceed 500 characters")
    private String installationAddress;

    @NotBlank(message = "City is required")
    @Size(max = 100, message = "City must not exceed 100 characters")
    private String city;

    @NotBlank(message = "State is required")
    @Size(max = 100, message = "State must not exceed 100 characters")
    private String state;

    @NotBlank(message = "Postal code is required")
    @Size(max = 20, message = "Postal code must not exceed 20 characters")
    private String postalCode;

    @NotBlank(message = "Contact phone number is required")
    @Pattern(regexp = "^[+0-9\\s-]{7,20}$", message = "Please provide a valid contact phone number")
    private String contactPhone;

    @NotNull(message = "Preferred installation date is required")
    private LocalDate preferredInstallationDate;

    @Size(max = 1000, message = "Additional requirements must not exceed 1000 characters")
    private String additionalRequirements;
}
