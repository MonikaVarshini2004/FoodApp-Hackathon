package com.hackathon.foodapp.controller;

import com.hackathon.foodapp.dto.AuthDTO;
import com.hackathon.foodapp.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * AUTH CONTROLLER
 * Handles /api/auth/register and /api/auth/login endpoints.
 *
 * EVALUATOR TIP:
 * If asked "What does @RequestBody do?", answer:
 * "It tells Spring to read the HTTP request body (which is JSON from the frontend)
 *  and automatically convert (deserialize) it into our Java DTO object."
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody AuthDTO.RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthDTO.LoginResponse> login(@RequestBody AuthDTO.LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
