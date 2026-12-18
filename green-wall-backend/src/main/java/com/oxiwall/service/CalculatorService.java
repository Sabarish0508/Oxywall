package com.oxiwall.service;

import com.oxiwall.dto.CalculatorRequest;
import com.oxiwall.dto.CalculatorResponse;

public interface CalculatorService {
    CalculatorResponse estimate(CalculatorRequest request);
}
