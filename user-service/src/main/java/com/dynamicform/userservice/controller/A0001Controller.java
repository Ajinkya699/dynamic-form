package com.dynamicform.userservice.controller;

import com.dynamicform.userservice.dto.request.RegisterRequest;
import com.dynamicform.userservice.dto.response.UserResponse;
import com.dynamicform.userservice.service.A0001Service;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class A0001Controller {

    private final A0001Service userService;

    public A0001Controller(A0001Service userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        UserResponse response = userService.registerUser(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}