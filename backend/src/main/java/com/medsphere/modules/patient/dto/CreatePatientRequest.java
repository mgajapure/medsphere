package com.medsphere.modules.patient.dto;

public record CreatePatientRequest(
    String firstName,
    String lastName,
    String dateOfBirth,
    String gender,
    String phone,
    String email
) {}
