package com.dynamicform.userservice.service;

import com.dynamicform.userservice.dto.request.A0001Request;
import com.dynamicform.userservice.dto.request.A0001UpdateRequest;
import com.dynamicform.userservice.dto.response.A0001Response;
import com.dynamicform.userservice.entity.A0001;
import com.dynamicform.userservice.repository.A0001Repository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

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
    public A0001Response registerUser(A0001Request request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        A0001 user = new A0001();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        A0001 savedUser = userRepository.save(user);

        return new A0001Response(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                savedUser.getCreatedAt()
        );
    }

    @Transactional(readOnly = true)
    public List<A0001Response> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(user -> new A0001Response(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getRole(),
                        user.getCreatedAt()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public A0001Response getUserById(Long id) {

        A0001 user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new A0001Response(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getCreatedAt()
        );
    }

    @Transactional
    public A0001Response updateUser(Long id, A0001UpdateRequest request) {

        A0001 user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        userRepository.findByEmail(request.getEmail())
                .ifPresent(existingUser -> {
                    if (!existingUser.getId().equals(id)) {
                        throw new RuntimeException("Email already registered");
                    }
                });

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());

        A0001 updatedUser = userRepository.save(user);

        return new A0001Response(
                updatedUser.getId(),
                updatedUser.getName(),
                updatedUser.getEmail(),
                updatedUser.getRole(),
                updatedUser.getCreatedAt()
        );
    }

    @Transactional
    public void deleteUser(Long id) {

        A0001 user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        userRepository.delete(user);
    }
}