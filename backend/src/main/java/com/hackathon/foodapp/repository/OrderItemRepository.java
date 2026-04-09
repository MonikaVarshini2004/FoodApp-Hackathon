package com.hackathon.foodapp.repository;

import com.hackathon.foodapp.model.OrderItem;
import com.hackathon.foodapp.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * ORDER ITEM REPOSITORY
 */
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrder(Order order);
}
