package com.hackathon.foodapp.model;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

/**
 * RESTAURANT ENTITY
 * Stores information about the food outlets.
 * 
 * Relationship: One Restaurant can have Many MenuItems (One-to-Many).
 */
@Entity
@Table(name = "restaurants")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String address;

    @OneToMany(mappedBy = "restaurant", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<MenuItem> menuItems;
}
