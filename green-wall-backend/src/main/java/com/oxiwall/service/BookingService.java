package com.oxiwall.service;

import com.oxiwall.dto.BookingRequest;
import com.oxiwall.dto.BookingResponse;

import java.util.List;

public interface BookingService {
    BookingResponse createBooking(String customerEmail, BookingRequest request);
    List<BookingResponse> getMyBookings(String customerEmail);
    BookingResponse getBookingByIdForCustomer(String customerEmail, Long bookingId);
    BookingResponse cancelBooking(String customerEmail, Long bookingId);
}
