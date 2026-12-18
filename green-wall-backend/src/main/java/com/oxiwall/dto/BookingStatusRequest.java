package com.oxiwall.dto;

import com.oxiwall.enums.BookingStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class BookingStatusRequest {

    @NotNull(message = "Booking status is required")
    private BookingStatus status;

    @Size(max = 1000, message = "Admin remarks must not exceed 1000 characters")
    private String adminRemarks;
}
