package com.oxiwall.dto;

import com.oxiwall.enums.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    private String bookingReference;
    private Long customerId;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
    private Long productId;
    private String productName;
    private String productImageUrl;
    private BigDecimal wallWidth;
    private BigDecimal wallHeight;
    private BigDecimal totalArea;
    private BigDecimal pricePerSqftSnapshot;
    private BigDecimal estimatedPrice;
    private String installationAddress;
    private String city;
    private String state;
    private String postalCode;
    private String contactPhone;
    private LocalDate preferredInstallationDate;
    private String additionalRequirements;
    private BookingStatus status;
    private String adminRemarks;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
