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
public class CustomerDashboardResponse {
    private UserSummaryDto profile;
    private long totalBookings;
    private long pendingBookings;
    private long approvedBookings;
    private long confirmedBookings;
    private long inProgressBookings;
    private long completedBookings;
    private long rejectedBookings;
    private long cancelledBookings;
    private List<BookingResponse> bookings;
}
