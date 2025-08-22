package com.efe.examSimulator.exam.submission.admin.service;

import com.efe.examSimulator.exam.submission.admin.dto.VAdminLoginDto;
import com.efe.examSimulator.exam.submission.admin.dto.VAdminRegistrationDto;
import com.efe.examSimulator.exam.submission.admin.dto.VApiResponse;
import com.efe.examSimulator.exam.submission.admin.entity.Admin;

public interface VAdminService {

    VApiResponse<Admin> registerAdmin(VAdminRegistrationDto registrationDto);

    VApiResponse<String> loginAdmin(VAdminLoginDto loginDto);

    Admin findByUsername(String username);
}