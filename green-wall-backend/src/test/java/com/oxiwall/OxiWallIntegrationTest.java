package com.oxiwall;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.LocalDate;
import java.util.Map;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class OxiWallIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private static String customerToken;
    private static String secondCustomerToken;
    private static String adminToken;
    private static Long seededProductId;
    private static Long createdBookingId;
    private static Long secondBookingId;

    @Test
    @Order(1)
    void testGuestProductBrowsingAndPriceVerification() throws Exception {
        MvcResult result = mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(4))))
                .andExpect(jsonPath("$[*].name", hasItems("Artificial Moss Wall", "Living Moss Wall", "Preserved Moss Wall", "Designer Art Wall")))
                .andReturn();

        JsonNode products = objectMapper.readTree(result.getResponse().getContentAsString());
        for (JsonNode p : products) {
            if ("Living Moss Wall".equals(p.get("name").asText())) {
                seededProductId = p.get("id").asLong();
            }
        }
    }

    @Test
    @Order(2)
    void testGuestCalculatorAndPriceAccuracy() throws Exception {
        Map<String, Object> req = Map.of(
                "productId", seededProductId,
                "width", 10,
                "height", 8,
                "setting", "residential"
        );

        mockMvc.perform(post("/api/calculator/estimate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.area").value(80.0))
                .andExpect(jsonPath("$.pricePerSqft").value(450.0))
                .andExpect(jsonPath("$.estimatedCost").value(36000.0))
                .andExpect(jsonPath("$.greenScore", greaterThan(0)));
    }

    @Test
    @Order(3)
    void testCustomerRegistrationAndDuplicateEmailPrevention() throws Exception {
        Map<String, Object> registerReq = Map.of(
                "fullName", "Aarav Sharma",
                "email", "aarav@example.com",
                "phoneNumber", "+91 9811122233",
                "password", "Secret@123",
                "confirmPassword", "Secret@123"
        );

        MvcResult res = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.role").value("CUSTOMER"))
                .andReturn();

        customerToken = objectMapper.readTree(res.getResponse().getContentAsString()).get("token").asText();

        // Duplicate email must fail with 409 Conflict
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerReq)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message", containsString("already exists")));

        // Register second customer for isolation tests
        Map<String, Object> secondReq = Map.of(
                "fullName", "Neha Gupta",
                "email", "neha@example.com",
                "phoneNumber", "+91 9822233344",
                "password", "Secret@123",
                "confirmPassword", "Secret@123"
        );
        MvcResult res2 = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(secondReq)))
                .andExpect(status().isCreated())
                .andReturn();
        secondCustomerToken = objectMapper.readTree(res2.getResponse().getContentAsString()).get("token").asText();
    }

    @Test
    @Order(4)
    void testCustomerLoginAndInvalidPasswordHandling() throws Exception {
        // Valid login
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "aarav@example.com",
                                "password", "Secret@123"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.email").value("aarav@example.com"));

        // Invalid password
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "aarav@example.com",
                                "password", "WrongPassword!"
                        ))))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid email or password"));
    }

    @Test
    @Order(5)
    void testAdminLogin() throws Exception {
        MvcResult res = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "admin@oxywall-test.com",
                                "password", "TestAdmin@123"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.role").value("ADMIN"))
                .andReturn();

        adminToken = objectMapper.readTree(res.getResponse().getContentAsString()).get("token").asText();
    }

    @Test
    @Order(6)
    void testCustomerBookingAndServerPriceCalculation() throws Exception {
        // Guest must be rejected
        Map<String, Object> bookingReq = Map.of(
                "productId", seededProductId,
                "wallWidth", 12,
                "wallHeight", 10,
                "installationAddress", "B-42, Sector 15",
                "city", "Noida",
                "state", "Uttar Pradesh",
                "postalCode", "201301",
                "contactPhone", "+91 9811122233",
                "preferredInstallationDate", LocalDate.now().plusDays(7).toString(),
                "additionalRequirements", "Needs drip irrigation timer"
        );

        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bookingReq)))
                .andExpect(status().isUnauthorized());

        MvcResult res = mockMvc.perform(post("/api/bookings")
                        .header("Authorization", "Bearer " + customerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bookingReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.bookingReference", startsWith("OXY-")))
                .andExpect(jsonPath("$.totalArea").value(120.0))
                .andExpect(jsonPath("$.pricePerSqftSnapshot").value(450.0))
                .andExpect(jsonPath("$.estimatedPrice").value(54000.0))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andReturn();

        createdBookingId = objectMapper.readTree(res.getResponse().getContentAsString()).get("id").asLong();

        // Create second booking for rejection/cancellation testing
        MvcResult res2 = mockMvc.perform(post("/api/bookings")
                        .header("Authorization", "Bearer " + customerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bookingReq)))
                .andExpect(status().isCreated())
                .andReturn();
        secondBookingId = objectMapper.readTree(res2.getResponse().getContentAsString()).get("id").asLong();
    }

    @Test
    @Order(7)
    void testCustomerBookingHistoryAndAccessRestrictions() throws Exception {
        mockMvc.perform(get("/api/bookings/my")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));

        // Second customer cannot view first customer's booking
        mockMvc.perform(get("/api/bookings/" + createdBookingId)
                        .header("Authorization", "Bearer " + secondCustomerToken))
                .andExpect(status().isForbidden());

        // Customer cannot access admin endpoints
        mockMvc.perform(get("/api/admin/dashboard")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/bookings")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isForbidden());
    }

    @Test
    @Order(8)
    void testAdminAccessRestrictionsAndBookingWorkflow() throws Exception {
        // Guest cannot access admin endpoints
        mockMvc.perform(get("/api/admin/dashboard"))
                .andExpect(status().isUnauthorized());

        // Admin approves first booking
        mockMvc.perform(patch("/api/admin/bookings/" + createdBookingId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "APPROVED",
                                "adminRemarks", "Site survey approved"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("APPROVED"))
                .andExpect(jsonPath("$.adminRemarks").value("Site survey approved"));

        // Customer cannot cancel an APPROVED booking
        mockMvc.perform(patch("/api/bookings/" + createdBookingId + "/cancel")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isBadRequest());

        // Customer CAN cancel a PENDING booking
        mockMvc.perform(patch("/api/bookings/" + secondBookingId + "/cancel")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CANCELLED"));

        // Admin cannot transition a CANCELLED booking
        mockMvc.perform(patch("/api/admin/bookings/" + secondBookingId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "REJECTED",
                                "adminRemarks", "Should fail"
                        ))))
                .andExpect(status().isBadRequest());

        // Admin rejects another new booking
        Map<String, Object> thirdBooking = Map.of(
                "productId", seededProductId,
                "wallWidth", 5,
                "wallHeight", 5,
                "installationAddress", "12 MG Road",
                "city", "Gurgaon",
                "state", "Haryana",
                "postalCode", "122001",
                "contactPhone", "+91 9811122233",
                "preferredInstallationDate", LocalDate.now().plusDays(10).toString()
        );
        MvcResult res3 = mockMvc.perform(post("/api/bookings")
                        .header("Authorization", "Bearer " + customerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(thirdBooking)))
                .andExpect(status().isCreated())
                .andReturn();
        Long thirdId = objectMapper.readTree(res3.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(patch("/api/admin/bookings/" + thirdId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "REJECTED",
                                "adminRemarks", "Wall outside service zone"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("REJECTED"));

        // Admin dashboard reflects counts
        mockMvc.perform(get("/api/admin/dashboard")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalBookings").value(3))
                .andExpect(jsonPath("$.approvedBookings").value(1))
                .andExpect(jsonPath("$.rejectedBookings").value(1))
                .andExpect(jsonPath("$.cancelledBookings").value(1));
    }

    @Test
    @Order(9)
    void testAdminProductManagementAndRestrictions() throws Exception {
        Map<String, Object> newProduct = Map.of(
                "name", "Acoustic Fern Wall",
                "description", "Sound-absorbing indoor moss and fern panel",
                "benefits", "Noise dampening,Zero soil",
                "pricePerSqft", 850.00,
                "imageUrl", "https://images.unsplash.com/photo-1647629317743-5b16c8848762?auto=format&fit=crop&q=80&w=1000",
                "available", true
        );

        // Customer cannot create products
        mockMvc.perform(post("/api/admin/products")
                        .header("Authorization", "Bearer " + customerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newProduct)))
                .andExpect(status().isForbidden());

        // Admin creates product
        MvcResult createRes = mockMvc.perform(post("/api/admin/products")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newProduct)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Acoustic Fern Wall"))
                .andReturn();

        Long newProductId = objectMapper.readTree(createRes.getResponse().getContentAsString()).get("id").asLong();

        // Admin updates product price
        Map<String, Object> updateReq = Map.of(
                "name", "Acoustic Fern Wall",
                "description", "Updated sound-absorbing indoor panel",
                "benefits", "Noise dampening,Zero soil",
                "pricePerSqft", 900.00,
                "imageUrl", "https://images.unsplash.com/photo-1647629317743-5b16c8848762?auto=format&fit=crop&q=80&w=1000",
                "available", true
        );
        mockMvc.perform(put("/api/admin/products/" + newProductId)
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.pricePerSqft").value(900.0));

        // Admin disables availability -> hidden from public /api/products
        mockMvc.perform(patch("/api/admin/products/" + newProductId + "/availability")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("available", false))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.available").value(false));

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].name", not(hasItem("Acoustic Fern Wall"))));

        // Admin deletes unused product
        mockMvc.perform(delete("/api/admin/products/" + newProductId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isNoContent());
    }
}
