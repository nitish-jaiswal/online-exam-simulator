package com.efe.examSimulator.exam.submission.admin.service;

import com.efe.examSimulator.exam.submission.admin.dto.VAdminLoginDto;
import com.efe.examSimulator.exam.submission.admin.dto.VAdminRegistrationDto;
import com.efe.examSimulator.exam.submission.admin.dto.VApiResponse;
import com.efe.examSimulator.exam.submission.admin.entity.Admin;
import com.efe.examSimulator.exam.submission.admin.repository.VAdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VAdminServiceImpl implements VAdminService {

    private final VAdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final com.efe.examSimulator.exam.submission.admin.service.VJwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Override
    public VApiResponse<Admin> registerAdmin(VAdminRegistrationDto registrationDto) {
        try {
            // Check if username already exists
            if (adminRepository.existsByUsername(registrationDto.getUsername())) {
                return VApiResponse.error("Username already exists");
            }

            // Check if email already exists
            if (adminRepository.existsByEmail(registrationDto.getEmail())) {
                return VApiResponse.error("Email already exists");
            }

            // Create new admin
            Admin admin = new Admin();
            admin.setUsername(registrationDto.getUsername());
            admin.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
            admin.setEmail(registrationDto.getEmail());
            admin.setRole(registrationDto.getRole());

            Admin savedAdmin = adminRepository.save(admin);

            // Remove password from response
            savedAdmin.setPassword(null);

            return VApiResponse.success("Admin registered successfully", savedAdmin);

        } catch (Exception e) {
            return VApiResponse.error("Registration failed: " + e.getMessage());
        }
    }

    @Override
    public VApiResponse<String> loginAdmin(VAdminLoginDto loginDto) {
        try {
            // Authenticate user
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginDto.getUsername(),
                            loginDto.getPassword()
                    )
            );

            // Find admin by username
            Admin admin = adminRepository.findByUsername(loginDto.getUsername())
                    .orElseThrow(() -> new RuntimeException("Admin not found"));

            // Generate JWT token
            String jwtToken = jwtService.generateToken(admin);

            return VApiResponse.success("Login successful", jwtToken);

        } catch (AuthenticationException e) {
            return VApiResponse.error("Invalid username or password");
        } catch (Exception e) {
            return VApiResponse.error("Login failed: " + e.getMessage());
        }
    }

    @Override
    public Admin findByUsername(String username) {
        return adminRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Admin not found with username: " + username));
    }
}