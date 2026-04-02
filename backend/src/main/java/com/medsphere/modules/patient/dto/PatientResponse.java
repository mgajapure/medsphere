package com.medsphere.modules.patient.dto;

public record PatientResponse(
    Long id,
    String mrn,
    String firstName,
    String lastName,
    String dateOfBirth,
    String gender,
    String phone,
    String email
) {}
