package com.oxiwall.controller;

import com.oxiwall.dto.CalculatorRequest;
import com.oxiwall.dto.CalculatorResponse;
import com.oxiwall.service.CalculatorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/calculator")
@RequiredArgsConstructor
public class CalculatorController {

    private final CalculatorService calculatorService;

    @PostMapping("/estimate")
    public ResponseEntity<CalculatorResponse> estimate(@Valid @RequestBody CalculatorRequest request) {
        return ResponseEntity.ok(calculatorService.estimate(request));
    }
}
