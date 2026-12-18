package com.oxiwall.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CalculatorResponse {
    private Long productId;
    private String productName;
    private BigDecimal width;
    private BigDecimal height;
    private BigDecimal area;
    private BigDecimal pricePerSqft;
    private BigDecimal estimatedCost;
    private double dustReduction;
    private double pm25Mitigation;
    private double tempReduction;
    private double co2Absorption;
    private int greenScore;
}
