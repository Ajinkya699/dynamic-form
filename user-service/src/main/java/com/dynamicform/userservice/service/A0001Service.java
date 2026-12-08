package com.dynamicform.userservice.service;

import com.dynamicform.userservice.dto.request.RegisterRequest;
import com.dynamicform.userservice.dto.response.UserResponse;
import com.dynamicform.userservice.entity.A0001;
import com.dynamicform.userservice.repository.A0001Repository;
import com.dynamicform.userservice.repository.A0001Repository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class A0001Service {

    private final A0001Repository userRepository;
    private final PasswordEncoder passwordEncoder;

    public A0001Service(A0001Repository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserResponse registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        A0001 user = new A0001();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        A0001 savedUser = userRepository.save(user);

        return new UserResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                savedUser.getCreatedAt()
        );
    }
}