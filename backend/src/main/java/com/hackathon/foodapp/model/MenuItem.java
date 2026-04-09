package com.hackathon.foodapp.model;

import jakarta.persistence.*;
import lombok.*;

/**
 * MENU ITEM ENTITY
 * Represents a food item in a restaurant's menu.
 * 
 * Relationship: Many MenuItems belong to One Restaurant (Many-to-One).
 */
@Entity
@Table(name = "menu_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;

    private Double price;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "restaurant_id", nullable = false)
    private Restaurant restaurant;
}
