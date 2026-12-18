package com.oxiwall.service.impl;

import com.oxiwall.dto.BookingResponse;
import com.oxiwall.dto.CustomerDashboardResponse;
import com.oxiwall.entity.User;
import com.oxiwall.enums.BookingStatus;
import com.oxiwall.exception.ResourceNotFoundException;
import com.oxiwall.repository.BookingRepository;
import com.oxiwall.repository.UserRepository;
import com.oxiwall.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;

    @Override
    @Transactional(readOnly = true)
    public CustomerDashboardResponse getDashboard(String customerEmail) {
        User customer = userRepository.findByEmailIgnoreCase(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer account not found"));

        List<BookingResponse> bookings = bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customer.getId())
                .stream()
                .map(BookingServiceImpl::toResponse)
                .toList();

        return CustomerDashboardResponse.builder()
                .profile(AuthServiceImpl.toSummary(customer))
                .totalBookings(bookings.size())
                .pendingBookings(countByStatus(bookings, BookingStatus.PENDING))
                .approvedBookings(countByStatus(bookings, BookingStatus.APPROVED))
                .confirmedBookings(countByStatus(bookings, BookingStatus.CONFIRMED))
                .inProgressBookings(countByStatus(bookings, BookingStatus.IN_PROGRESS))
                .completedBookings(countByStatus(bookings, BookingStatus.COMPLETED))
                .rejectedBookings(countByStatus(bookings, BookingStatus.REJECTED))
                .cancelledBookings(countByStatus(bookings, BookingStatus.CANCELLED))
                .bookings(bookings)
                .build();
    }

    private long countByStatus(List<BookingResponse> bookings, BookingStatus status) {
        return bookings.stream().filter(b -> b.getStatus() == status).count();
    }
}
