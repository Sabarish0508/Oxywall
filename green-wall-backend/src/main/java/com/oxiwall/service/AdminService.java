package com.oxiwall.service;

import com.oxiwall.dto.AdminDashboardResponse;
import com.oxiwall.dto.BookingResponse;
import com.oxiwall.dto.BookingStatusRequest;
import com.oxiwall.enums.BookingStatus;

import java.util.List;

public interface AdminService {
    List<BookingResponse> getAllBookings(BookingStatus status);
    BookingResponse getBookingById(Long bookingId);
    BookingResponse updateBookingStatus(Long bookingId, BookingStatusRequest request);
    AdminDashboardResponse getDashboard();
}
