package com.hackathon.foodapp.repository;

import com.hackathon.foodapp.model.Order;
import com.hackathon.foodapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * ORDER REPOSITORY
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);
    List<Order> findByUserId(Long userId);
    List<Order> findByStatus(String status);
}
