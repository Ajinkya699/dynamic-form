package com.dynamicform.formservice.service;

import com.dynamicform.formservice.dto.request.F0001Request;
import com.dynamicform.formservice.dto.response.F0001FieldResponse;
import com.dynamicform.formservice.dto.response.F0001Response;

import com.dynamicform.formservice.entity.F0001;
import com.dynamicform.formservice.entity.F0001_Field;
import com.dynamicform.formservice.repository.F0001Repository;

import jakarta.transaction.Transactional;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class F0001Service {

    private final F0001Repository formRepository;


    public F0001Service(F0001Repository formRepository) {
        this.formRepository = formRepository;
    }

    // CREATE FORM
    @Transactional
    public F0001Response createForm(F0001Request request, String ownerEmail) {

        F0001 form = new F0001();

        form.setTitle(request.getTitle());
        form.setDescription(request.getDescription());
        form.setOwnerEmail(ownerEmail);
        form.setPublished(false);

        List<F0001_Field> fields = request.getFields()
                .stream()
                .map(fieldRequest -> {

                    F0001_Field field = new F0001_Field();

                    field.setLabel(fieldRequest.getLabel());
                    field.setFieldType(fieldRequest.getFieldType());
                    field.setRequired(fieldRequest.isRequired());
                    field.setOptions(fieldRequest.getOptions());
                    field.setDisplayOrder(fieldRequest.getDisplayOrder());
                    field.setFieldKey(fieldRequest.getFieldKey());

                    field.setF0001(form);

                    return field;

                }).toList();

        form.setFields(fields);

        F0001 savedForm = formRepository.save(form);

        return mapToResponse(savedForm);
    }


    // GET ALL FORMS OF LOGGED-IN USER
    @Transactional
    public List<F0001Response> getAllForms(String ownerEmail) {

        return formRepository.findAllByOwnerEmail(ownerEmail)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // GET PARTICULAR FORM
    @Transactional
    public F0001Response getFormById(Long id, String ownerEmail) {

        F0001 form = formRepository.findByIdAndOwnerEmail(id, ownerEmail)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Form not found"
                        )
                );

        return mapToResponse(form);
    }


    // ENTITY TO DTO MAPPING
    private F0001Response mapToResponse(F0001 form) {

        F0001Response response = new F0001Response();

        response.setId(form.getId());
        response.setTitle(form.getTitle());
        response.setDescription(form.getDescription());
        response.setPublished(form.isPublished());
        response.setCreatedAt(form.getCreatedAt());
        response.setUpdatedAt(form.getUpdatedAt());

        List<F0001FieldResponse> fields = form.getFields()
                .stream()
                .map(field -> {

                    F0001FieldResponse fieldResponse = new F0001FieldResponse();

                    fieldResponse.setId(field.getFieldId());
                    fieldResponse.setLabel(field.getLabel());
                    fieldResponse.setFieldType(field.getFieldType());
                    fieldResponse.setRequired(field.isRequired());
                    fieldResponse.setOptions(field.getOptions());
                    fieldResponse.setDisplayOrder(field.getDisplayOrder());
                    fieldResponse.setFieldKey(field.getFieldKey());

                    return fieldResponse;

                }).toList();

        response.setFields(fields);

        return response;
    }


    // GET FORM FOR SUBMISSION BY ANY AUTHENTICATED USER
    @Transactional
    public F0001Response getFormForSubmission(Long id) {

        F0001 form = formRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Form not found"
                        )
                );

        return mapToResponse(form);
    }

}