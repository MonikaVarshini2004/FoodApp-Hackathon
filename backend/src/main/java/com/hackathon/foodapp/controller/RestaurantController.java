package com.hackathon.foodapp.controller;

import com.hackathon.foodapp.dto.RestaurantDTO;
import com.hackathon.foodapp.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * RESTAURANT CONTROLLER
 * Exposes endpoints for the frontend to fetch restaurant data.
 */
@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin(origins = "*") // Allows React to call this API
public class RestaurantController {

    @Autowired
    private RestaurantService restaurantService;

    @GetMapping
    public ResponseEntity<List<RestaurantDTO>> getAllRestaurants() {
        return ResponseEntity.ok(restaurantService.getAllRestaurants());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantDTO> getRestaurantById(@PathVariable Long id) {
        return ResponseEntity.ok(restaurantService.getRestaurantById(id));
    }
}
