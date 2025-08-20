package com.efe.examSimulator.moduleCandidateRegistration.controller;

import com.efe.examSimulator.moduleCandidateRegistration.dto.ApiResponse;
import com.efe.examSimulator.moduleCandidateRegistration.dto.LoginRequest;
import com.efe.examSimulator.moduleCandidateRegistration.dto.LoginResponse;
import com.efe.examSimulator.moduleCandidateRegistration.dto.RegisterRequest;
import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import com.efe.examSimulator.moduleCandidateRegistration.repository.CandidateRepository;
import com.efe.examSimulator.moduleCandidateRegistration.service.CandidateService;
import com.efe.examSimulator.moduleCandidateRegistration.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/v1")
public class CandidateController {

    @Autowired
    private CandidateService candidateService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@RequestBody RegisterRequest request) {
        ApiResponse response = candidateService.registerCandidate(request);

        if (response.getMessage().equals("Email already registered")) {
            return ResponseEntity.status(400).body(response);
        }

        return ResponseEntity.status(201).body(response);
    }

    @Autowired
    CandidateRepository candidateRepository;
    JwtUtil jwtUtil = new JwtUtil();
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        Candidate candidate = candidateRepository.findByEmail(request.getEmail())
                .orElse(null);
        System.out.println("hello  -> "+candidate);
        if (candidate == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new LoginResponse("Invalid email or password", null));
        }
        System.out.println("hello2  -> "+candidate);
        if (!passwordEncoder.matches(request.getPassword(), candidate.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new LoginResponse("Invalid email or password", null));
        }

        System.out.println("hello3  -> "+candidate);
        String token = jwtUtil.generateToken(candidate.getEmail());

        return ResponseEntity.ok(new LoginResponse("Login successful", token));
    }
}
