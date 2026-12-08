package com.dynamicform.userservice.common.entity;

import jakarta.persistence.*;

@MappedSuperclass
public abstract class BaseEntity extends BaseAuditEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}