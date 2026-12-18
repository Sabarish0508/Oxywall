package com.oxiwall.service.impl;

import com.oxiwall.dto.CalculatorRequest;
import com.oxiwall.dto.CalculatorResponse;
import com.oxiwall.entity.MossProduct;
import com.oxiwall.exception.BadRequestException;
import com.oxiwall.exception.ResourceNotFoundException;
import com.oxiwall.repository.MossProductRepository;
import com.oxiwall.service.CalculatorService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
@RequiredArgsConstructor
public class CalculatorServiceImpl implements CalculatorService {

    private final MossProductRepository productRepository;

    @Override
    @Transactional(readOnly = true)
    public CalculatorResponse estimate(CalculatorRequest request) {
        MossProduct product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Moss product not found with id: " + request.getProductId()));

        if (!Boolean.TRUE.equals(product.getAvailable())) {
            throw new BadRequestException("Selected moss wall product is currently unavailable");
        }

        BigDecimal width = request.getWidth().setScale(2, RoundingMode.HALF_UP);
        BigDecimal height = request.getHeight().setScale(2, RoundingMode.HALF_UP);
        BigDecimal area = width.multiply(height).setScale(2, RoundingMode.HALF_UP);
        BigDecimal pricePerSqft = product.getPricePerSqft().setScale(2, RoundingMode.HALF_UP);
        BigDecimal estimatedCost = area.multiply(pricePerSqft).setScale(2, RoundingMode.HALF_UP);

        String lowerName = product.getName().toLowerCase();
        boolean isLiving = lowerName.contains("living") || lowerName.contains("live");
        boolean isPreserved = lowerName.contains("preserved");
        double impactFactor = isLiving ? 1.0 : (isPreserved ? 0.2 : 0.25);

        double areaVal = area.doubleValue();
        double dustRed = Math.min(95.0, (Math.sqrt(areaVal) * 6.8 + 22.0) * (isLiving ? 1.0 : 0.6));
        double tempRed = Math.min(9.5, (Math.sqrt(areaVal) * 0.7 + 2.5) * impactFactor);
        double settingMultiplier = "industrial".equalsIgnoreCase(request.getSetting()) ? 1.2 : 1.0;
        double co2Abs = (areaVal * 3.8) * impactFactor * settingMultiplier;
        double pmMitigation = Math.min(92.0, (Math.sqrt(areaVal) * 7.2 + 18.0) * impactFactor);

        double baseScore = (areaVal / 500.0) * 100.0;
        if ("industrial".equalsIgnoreCase(request.getSetting())) {
            baseScore += 25.0;
        }
        double scoreMultiplier = isLiving ? 1.0 : 0.65 + (impactFactor * 0.4);
        int greenScore = (int) Math.round(Math.min(100.0, Math.max(10.0, (baseScore + (dustRed / 2.0)) * scoreMultiplier)));

        return CalculatorResponse.builder()
                .productId(product.getId())
                .productName(product.getName())
                .width(width)
                .height(height)
                .area(area)
                .pricePerSqft(pricePerSqft)
                .estimatedCost(estimatedCost)
                .dustReduction(round1(dustRed))
                .pm25Mitigation(round1(pmMitigation))
                .tempReduction(round1(tempRed))
                .co2Absorption(round1(co2Abs))
                .greenScore(greenScore)
                .build();
    }

    private double round1(double val) {
        return Math.round(val * 10.0) / 10.0;
    }
}
