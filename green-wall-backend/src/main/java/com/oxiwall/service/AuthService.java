package com.oxiwall.service;

import com.oxiwall.dto.AuthResponse;
import com.oxiwall.dto.LoginRequest;
import com.oxiwall.dto.RegisterRequest;
import com.oxiwall.dto.UserSummaryDto;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    UserSummaryDto getCurrentUser(String email);
}
