package com.oxiwall.service.impl;

import com.oxiwall.dto.BookingRequest;
import com.oxiwall.dto.BookingResponse;
import com.oxiwall.entity.Booking;
import com.oxiwall.entity.MossProduct;
import com.oxiwall.entity.User;
import com.oxiwall.enums.BookingStatus;
import com.oxiwall.exception.BadRequestException;
import com.oxiwall.exception.ForbiddenException;
import com.oxiwall.exception.ResourceNotFoundException;
import com.oxiwall.repository.BookingRepository;
import com.oxiwall.repository.MossProductRepository;
import com.oxiwall.repository.UserRepository;
import com.oxiwall.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final MossProductRepository productRepository;

    @Override
    @Transactional
    public BookingResponse createBooking(String customerEmail, BookingRequest request) {
        User customer = userRepository.findByEmailIgnoreCase(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer account not found"));

        MossProduct product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Moss wall product not found with id: " + request.getProductId()));

        if (!Boolean.TRUE.equals(product.getAvailable())) {
            throw new BadRequestException("Selected moss wall product is currently unavailable for booking");
        }

        if (request.getPreferredInstallationDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Preferred installation date cannot be in the past");
        }

        BigDecimal width = request.getWallWidth().setScale(2, RoundingMode.HALF_UP);
        BigDecimal height = request.getWallHeight().setScale(2, RoundingMode.HALF_UP);
        BigDecimal totalArea = width.multiply(height).setScale(2, RoundingMode.HALF_UP);
        BigDecimal priceSnapshot = product.getPricePerSqft().setScale(2, RoundingMode.HALF_UP);
        BigDecimal estimatedPrice = totalArea.multiply(priceSnapshot).setScale(2, RoundingMode.HALF_UP);

        String reference = "OXY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Booking booking = Booking.builder()
                .bookingReference(reference)
                .customer(customer)
                .product(product)
                .wallWidth(width)
                .wallHeight(height)
                .totalArea(totalArea)
                .pricePerSqftSnapshot(priceSnapshot)
                .estimatedPrice(estimatedPrice)
                .installationAddress(request.getInstallationAddress().trim())
                .city(request.getCity().trim())
                .state(request.getState().trim())
                .postalCode(request.getPostalCode().trim())
                .contactPhone(request.getContactPhone().trim())
                .preferredInstallationDate(request.getPreferredInstallationDate())
                .additionalRequirements(request.getAdditionalRequirements() != null ? request.getAdditionalRequirements().trim() : null)
                .status(BookingStatus.PENDING)
                .build();

        return toResponse(bookingRepository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> getMyBookings(String customerEmail) {
        User customer = userRepository.findByEmailIgnoreCase(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer account not found"));

        return bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customer.getId())
                .stream()
                .map(BookingServiceImpl::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingByIdForCustomer(String customerEmail, Long bookingId) {
        User customer = userRepository.findByEmailIgnoreCase(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer account not found"));

        Booking booking = bookingRepository.findWithDetailsById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));

        if (!booking.getCustomer().getId().equals(customer.getId())) {
            throw new ForbiddenException("You are not authorized to view this booking");
        }
        return toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse cancelBooking(String customerEmail, Long bookingId) {
        User customer = userRepository.findByEmailIgnoreCase(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer account not found"));

        Booking booking = bookingRepository.findWithDetailsById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));

        if (!booking.getCustomer().getId().equals(customer.getId())) {
            throw new ForbiddenException("You are not authorized to cancel this booking");
        }

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new BadRequestException("Only pending bookings can be cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        return toResponse(bookingRepository.save(booking));
    }

    public static BookingResponse toResponse(Booking booking) {
        return BookingResponse.builder()
                .id(booking.getId())
                .bookingReference(booking.getBookingReference())
                .customerId(booking.getCustomer().getId())
                .customerName(booking.getCustomer().getFullName())
                .customerEmail(booking.getCustomer().getEmail())
                .customerPhone(booking.getCustomer().getPhoneNumber())
                .productId(booking.getProduct().getId())
                .productName(booking.getProduct().getName())
                .productImageUrl(booking.getProduct().getImageUrl())
                .wallWidth(booking.getWallWidth())
                .wallHeight(booking.getWallHeight())
                .totalArea(booking.getTotalArea())
                .pricePerSqftSnapshot(booking.getPricePerSqftSnapshot())
                .estimatedPrice(booking.getEstimatedPrice())
                .installationAddress(booking.getInstallationAddress())
                .city(booking.getCity())
                .state(booking.getState())
                .postalCode(booking.getPostalCode())
                .contactPhone(booking.getContactPhone())
                .preferredInstallationDate(booking.getPreferredInstallationDate())
                .additionalRequirements(booking.getAdditionalRequirements())
                .status(booking.getStatus())
                .adminRemarks(booking.getAdminRemarks())
                .createdAt(booking.getCreatedAt())
                .updatedAt(booking.getUpdatedAt())
                .build();
    }
}
