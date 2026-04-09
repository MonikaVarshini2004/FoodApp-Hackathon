package com.hackathon.foodapp.service;

import com.hackathon.foodapp.model.Order;
import com.hackathon.foodapp.model.OrderItem;
import com.hackathon.foodapp.model.User;
import com.hackathon.foodapp.model.MenuItem;
import com.hackathon.foodapp.repository.OrderRepository;
import com.hackathon.foodapp.repository.MenuItemRepository;
import com.hackathon.foodapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

/**
 * ORDER SERVICE
 * Handles the business logic for placing and retrieving orders.
 *
 * EVALUATOR TIP:
 * If asked "What is @Service?", answer:
 * "It marks this class as a Service component in Spring's component scan. 
 *  It holds the business logic and sits between the Controller (handles HTTP) and 
 *  Repository (handles DB). This is the classic 3-layer architecture."
 */
@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Place a new order.
     * items: List of maps like [{"menuItemId": 1, "quantity": 2}, ...]
     */
    public Order placeOrder(Long userId, List<Map<String, Integer>> items) {
        User user = userRepository.findById(Long.valueOf(userId))
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = Order.builder()
                .user(user)
                .status("PENDING")
                .totalPrice(0.0)
                .build();

        double total = 0;
        for (Map<String, Integer> item : items) {
            Long menuItemId = Long.valueOf(item.get("menuItemId"));
            int quantity = item.get("quantity");

            MenuItem menuItem = menuItemRepository.findById(menuItemId)
                    .orElseThrow(() -> new RuntimeException("MenuItem not found: " + menuItemId));

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .menuItem(menuItem)
                    .quantity(quantity)
                    .build();

            order.getOrderItems().add(orderItem);
            total += menuItem.getPrice() * quantity;
        }

        order.setTotalPrice(total);
        return orderRepository.save(order);
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getOrderById(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    public Order updateStatus(Long orderId, String status) {
        Order order = getOrderById(orderId);
        order.setStatus(status);
        return orderRepository.save(order);
    }
}
