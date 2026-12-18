package com.oxiwall.controller;

import com.oxiwall.dto.CustomerDashboardResponse;
import com.oxiwall.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/customer")
@PreAuthorize("hasRole('CUSTOMER')")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerService customerService;

    @GetMapping("/dashboard")
    public ResponseEntity<CustomerDashboardResponse> getDashboard(Authentication authentication) {
        return ResponseEntity.ok(customerService.getDashboard(authentication.getName()));
    }
}
