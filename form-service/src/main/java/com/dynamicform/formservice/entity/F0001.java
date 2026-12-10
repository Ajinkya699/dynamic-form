package com.dynamicform.formservice.entity;

import com.dynamicform.formservice.common.entity.BaseEntity;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "F0001")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class F0001 extends BaseEntity {

    private String title;

    private String description;

    private String ownerEmail;

    private boolean published = false;

    @OneToMany(

            mappedBy = "f0001",

            cascade = CascadeType.ALL,

            orphanRemoval = true

    )

    private List<F0001_Field> fields = new ArrayList<>();
}
