package com.efe.examSimulator.moduleCandidateRegistration.service;

import com.efe.examSimulator.moduleCandidateRegistration.dto.*;
import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import com.efe.examSimulator.moduleCandidateRegistration.repository.CandidateRepository;
import com.efe.examSimulator.moduleCandidateRegistration.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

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
        if (candidate == null) {
            return new LoginResponse("Invalid email or password", null);
        }
        if (!passwordEncoder.matches(request.getPassword(), candidate.getPassword())) {
            return new LoginResponse("Invalid email or password", null);
        }

        String token = jwtUtil.generateToken(candidate.getEmail(),candidate.getCandidateId());

        return new LoginResponse("Login successful", token) ;
    }

    public CandiadateResponse getAll() {
        List<Candidate> candidates = candidateRepository.findAll();
        if (candidates.isEmpty()) {return new CandiadateResponse("No Candidates Registered", null);}
        return new CandiadateResponse("Fetched successfully",candidates);
    }
}
