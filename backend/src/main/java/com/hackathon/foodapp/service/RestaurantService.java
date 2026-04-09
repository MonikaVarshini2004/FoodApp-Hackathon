package com.hackathon.foodapp.service;

import com.hackathon.foodapp.dto.RestaurantDTO;
import com.hackathon.foodapp.dto.MenuItemDTO;
import com.hackathon.foodapp.model.Restaurant;
import com.hackathon.foodapp.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

/**
 * RESTAURANT SERVICE
 * Handles the business logic for restaurants.
 */
@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepository restaurantRepository;

    public List<RestaurantDTO> getAllRestaurants() {
        return restaurantRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public RestaurantDTO getRestaurantById(Long id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
        return convertToDTO(restaurant);
    }

    private RestaurantDTO convertToDTO(Restaurant restaurant) {
        return RestaurantDTO.builder()
                .id(restaurant.getId())
                .name(restaurant.getName())
                .address(restaurant.getAddress())
                .menuItems(restaurant.getMenuItems() != null ? 
                    restaurant.getMenuItems().stream()
                        .map(item -> MenuItemDTO.builder()
                            .id(item.getId())
                            .name(item.getName())
                            .description(item.getDescription())
                            .price(item.getPrice())
                            .build())
                        .collect(Collectors.toList()) : null)
                .build();
    }
}
