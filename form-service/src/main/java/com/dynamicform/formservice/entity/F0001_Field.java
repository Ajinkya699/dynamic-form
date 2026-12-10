package com.dynamicform.formservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Table(name = "F0001_Field")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class F0001_Field {
    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long fieldId;

    private String label;

    private String fieldType;

    private boolean required;

    private String fieldKey;

    @ElementCollection

    @CollectionTable(

            name = "field_options",

            joinColumns = @JoinColumn(name = "field_id")

    )

    @Column(name = "option_value")

    private List<String> options;

    private Integer displayOrder;

    @ManyToOne(fetch = FetchType.LAZY)

    @JoinColumn(name = "form_id")

    private F0001 f0001;
}
