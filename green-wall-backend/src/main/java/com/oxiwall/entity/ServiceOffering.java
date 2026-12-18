package com.oxiwall.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "services")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServiceOffering {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 150)
    private String name;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "icon_name", nullable = false, length = 60)
    private String iconName;

    @Column(name = "price_range", nullable = false, length = 80)
    private String priceRange;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String features;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "best_for", length = 180)
    private String bestFor;
}
