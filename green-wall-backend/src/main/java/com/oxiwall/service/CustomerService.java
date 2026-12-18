package com.oxiwall.service;

import com.oxiwall.dto.CustomerDashboardResponse;

public interface CustomerService {
    CustomerDashboardResponse getDashboard(String customerEmail);
}
