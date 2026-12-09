package com.dynamicform.userservice.service;

import com.dynamicform.userservice.dto.request.LoginRequest;
import com.dynamicform.userservice.dto.response.LoginResponse;
import com.dynamicform.userservice.entity.A0001;
import com.dynamicform.userservice.repository.A0001Repository;
import com.dynamicform.userservice.security.JwtService;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final A0001Repository a0001Repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(A0001Repository a0001Repository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {

        this.a0001Repository = a0001Repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {

        A0001 user = a0001Repository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponse(token);
    }
}