package com.oxiwall.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminDashboardResponse {
    private long totalBookings;
    private long pendingBookings;
    private long approvedBookings;
    private long rejectedBookings;
    private long confirmedBookings;
    private long inProgressBookings;
    private long completedInstallations;
    private long cancelledBookings;
    private long totalProducts;
    private long availableProducts;
    private List<BookingResponse> recentBookings;
}
