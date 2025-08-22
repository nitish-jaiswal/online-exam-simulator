package com.efe.examSimulator.exam.submission.admin.controller;

import com.efe.examSimulator.exam.submission.admin.dto.VAdminLoginDto;
import com.efe.examSimulator.exam.submission.admin.dto.VAdminRegistrationDto;
import com.efe.examSimulator.exam.submission.admin.dto.VApiResponse;
import com.efe.examSimulator.exam.submission.admin.entity.Admin;
import com.efe.examSimulator.exam.submission.admin.service.VAdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class VAdminController {

    private final VAdminService adminService;

    @PostMapping("/register")
    public ResponseEntity<VApiResponse<Admin>> registerAdmin(@Valid @RequestBody VAdminRegistrationDto registrationDto) {
        VApiResponse<Admin> response = adminService.registerAdmin(registrationDto);

        if (response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<VApiResponse<String>> loginAdmin(@Valid @RequestBody VAdminLoginDto loginDto) {
        VApiResponse<String> response = adminService.loginAdmin(loginDto);

        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<VApiResponse<Admin>> getProfile() {
        // This endpoint can be used to test JWT authentication
        // You can implement this later to get current admin profile
        return ResponseEntity.ok(VApiResponse.success("Profile endpoint - requires authentication"));
    }
}