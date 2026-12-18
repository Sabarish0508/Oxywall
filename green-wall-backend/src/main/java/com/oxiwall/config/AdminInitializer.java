package com.oxiwall.config;

import com.oxiwall.entity.User;
import com.oxiwall.enums.Role;
import com.oxiwall.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${oxywall.admin.full-name:OxyWall Administrator}")
    private String adminFullName;

    @Value("${oxywall.admin.email:}")
    private String adminEmail;

    @Value("${oxywall.admin.phone:+91 98765 43210}")
    private String adminPhone;

    @Value("${oxywall.admin.password:}")
    private String adminPassword;

    @Override
    public void run(ApplicationArguments args) {
        if (adminEmail == null || adminEmail.isBlank() || adminPassword == null || adminPassword.isBlank()) {
            log.warn("Initial ADMIN credentials not set via ADMIN_EMAIL / ADMIN_PASSWORD; skipping admin bootstrap.");
            return;
        }

        String normalizedEmail = adminEmail.trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            return;
        }

        User admin = User.builder()
                .fullName(adminFullName)
                .email(normalizedEmail)
                .phoneNumber(adminPhone)
                .password(passwordEncoder.encode(adminPassword))
                .role(Role.ADMIN)
                .build();
        userRepository.save(admin);
        log.info("Initialized default ADMIN account for {}", normalizedEmail);
    }
}
