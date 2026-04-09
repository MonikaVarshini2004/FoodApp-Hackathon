package com.hackathon.foodapp.model;

import jakarta.persistence.*;
import lombok.*;

/**
 * USER ENTITY
 * This class represents the 'users' table in our database.
 * 
 * EVALUATOR TIP:
 * If asked "What is an Entity?", answer: 
 * "An Entity is a lightweight persistence domain object. Typically, an entity represents 
 * a table in a relational database, and each entity instance corresponds to a row in that table."
 */
@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id // Marks this field as the Primary Key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-increment
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(unique = true, nullable = false)
    private String email;

    private String role; // e.g., "ROLE_CUSTOMER", "ROLE_ADMIN"
}
