package com.dynamicform.formservice.controller;

import com.dynamicform.formservice.dto.request.F0001Request;
import com.dynamicform.formservice.dto.response.F0001Response;
import com.dynamicform.formservice.service.F0001Service;

import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/forms")
public class F0001Controller {

    private final F0001Service f0001service;

    public F0001Controller(F0001Service f0001Service) {
        this.f0001service = f0001Service;
    }


    // CREATE FORM
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public F0001Response createForm(
            @Valid @RequestBody F0001Request request,
            Authentication authentication) {

        String ownerEmail = authentication.getName();

        return f0001service.createForm(request, ownerEmail);
    }


    // GET ALL FORMS
    @GetMapping
    public List<F0001Response> getAllForms(
            Authentication authentication) {

        String ownerEmail = authentication.getName();

        return f0001service.getAllForms(ownerEmail);
    }


    // GET PARTICULAR FORM
    @GetMapping("/{id}")
    public F0001Response getFormById(
            @PathVariable Long id,
            Authentication authentication) {

        String ownerEmail = authentication.getName();

        return f0001service.getFormById(id, ownerEmail);
    }

    // GET FORM FOR SUBMISSION
    @GetMapping("/{id}/submission-details")
    public F0001Response getFormForSubmission(
            @PathVariable Long id,
            Authentication authentication) {

        return f0001service.getFormForSubmission(id);
    }
}