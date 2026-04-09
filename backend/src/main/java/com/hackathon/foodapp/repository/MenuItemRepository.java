package com.hackathon.foodapp.repository;

import com.hackathon.foodapp.model.MenuItem;
import com.hackathon.foodapp.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * MENU ITEM REPOSITORY
 */
@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByRestaurant(Restaurant restaurant);
    List<MenuItem> findByRestaurantId(Long restaurantId);
}
