package com.example.backend.moduleCandidateRegistration.service;

import com.example.backend.moduleCandidateRegistration.dto.ApiResponse;
import com.example.backend.moduleCandidateRegistration.dto.LoginRequest;
import com.example.backend.moduleCandidateRegistration.dto.LoginResponse;
import com.example.backend.moduleCandidateRegistration.dto.RegisterRequest;
import com.example.backend.moduleCandidateRegistration.model.Candidate;
import com.example.backend.moduleCandidateRegistration.repository.CandidateRepository;
import com.example.backend.moduleCandidateRegistration.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class CandidateService {

    @Autowired
    private CandidateRepository candidateRepository;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public ApiResponse registerCandidate(RegisterRequest request) {
        if (candidateRepository.findByEmail(request.getEmail()).isPresent()) {
            return new ApiResponse("Email already registered");
        }

        Candidate candidate = Candidate.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .status(Candidate.Status.Active)
                .build();

        candidateRepository.save(candidate);

        return new ApiResponse("Registration successful");
    }
    JwtUtil jwtUtil = new JwtUtil();
    public LoginResponse login(LoginRequest request) {
        Candidate candidate = candidateRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (candidate == null || !passwordEncoder.matches(request.getPassword(), candidate.getPassword())) {
            return new LoginResponse("Invalid email or password", null);
        }

        String token = jwtUtil.generateToken(candidate.getEmail());
        return new LoginResponse("Login successful", token);
    }
}
