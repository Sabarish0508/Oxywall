package com.oxiwall.service.impl;

import com.oxiwall.dto.AdminDashboardResponse;
import com.oxiwall.dto.BookingResponse;
import com.oxiwall.dto.BookingStatusRequest;
import com.oxiwall.entity.Booking;
import com.oxiwall.enums.BookingStatus;
import com.oxiwall.exception.BadRequestException;
import com.oxiwall.exception.ResourceNotFoundException;
import com.oxiwall.repository.BookingRepository;
import com.oxiwall.repository.MossProductRepository;
import com.oxiwall.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final BookingRepository bookingRepository;
    private final MossProductRepository productRepository;

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings(BookingStatus status) {
        List<Booking> list = (status == null)
                ? bookingRepository.findAllByOrderByCreatedAtDesc()
                : bookingRepository.findByStatusOrderByCreatedAtDesc(status);

        return list.stream().map(BookingServiceImpl::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(Long bookingId) {
        Booking booking = bookingRepository.findWithDetailsById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));
        return BookingServiceImpl.toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse updateBookingStatus(Long bookingId, BookingStatusRequest request) {
        Booking booking = bookingRepository.findWithDetailsById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));

        if (booking.getStatus() == BookingStatus.CANCELLED && request.getStatus() != BookingStatus.CANCELLED) {
            throw new BadRequestException("Cancelled bookings cannot be transitioned to another status");
        }

        booking.setStatus(request.getStatus());
        if (request.getAdminRemarks() != null) {
            booking.setAdminRemarks(request.getAdminRemarks().trim());
        }
        return BookingServiceImpl.toResponse(bookingRepository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public AdminDashboardResponse getDashboard() {
        List<BookingResponse> recent = bookingRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .limit(10)
                .map(BookingServiceImpl::toResponse)
                .toList();

        long totalProducts = productRepository.count();
        long availableProducts = productRepository.findByAvailableTrueOrderByPricePerSqftAsc().size();

        return AdminDashboardResponse.builder()
                .totalBookings(bookingRepository.count())
                .pendingBookings(bookingRepository.countByStatus(BookingStatus.PENDING))
                .approvedBookings(bookingRepository.countByStatus(BookingStatus.APPROVED))
                .rejectedBookings(bookingRepository.countByStatus(BookingStatus.REJECTED))
                .confirmedBookings(bookingRepository.countByStatus(BookingStatus.CONFIRMED))
                .inProgressBookings(bookingRepository.countByStatus(BookingStatus.IN_PROGRESS))
                .completedInstallations(bookingRepository.countByStatus(BookingStatus.COMPLETED))
                .cancelledBookings(bookingRepository.countByStatus(BookingStatus.CANCELLED))
                .totalProducts(totalProducts)
                .availableProducts(availableProducts)
                .recentBookings(recent)
                .build();
    }
}
