package com.hackathon.foodapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

/**
 * RESTAURANT DTO
 * We use DTOs to control exactly what data goes to the frontend.
 * For example, we might not want to send internal DB IDs or sensitive data.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RestaurantDTO {
    private Long id;
    private String name;
    private String address;
    private List<MenuItemDTO> menuItems;
}
