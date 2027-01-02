package com.dynamicform.userservice.controller;

import com.dynamicform.userservice.dto.request.A0001Request;
import com.dynamicform.userservice.dto.request.A0001UpdateRequest;
import com.dynamicform.userservice.dto.response.A0001Response;
import com.dynamicform.userservice.service.A0001Service;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class A0001Controller {

    private final A0001Service userService;

    public A0001Controller(A0001Service userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<A0001Response> registerUser(
            @Valid @RequestBody A0001Request request) {

        A0001Response response = userService.registerUser(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    @GetMapping
    public ResponseEntity<List<A0001Response>> getAllUsers() {
        List<A0001Response> users = userService.getAllUsers();
        return ResponseEntity.ok(users);

    }

    @GetMapping("/{id}")
    public ResponseEntity<A0001Response> getUserById(
            @PathVariable Long id) {

        A0001Response response = userService.getUserById(id);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<A0001Response> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody A0001UpdateRequest request) {

        A0001Response response = userService.updateUser(id, request);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {

        userService.deleteUser(id);

        return ResponseEntity.noContent().build();
    }
}