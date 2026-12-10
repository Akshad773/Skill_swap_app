package com.skillswap.api.auth;

import com.skillswap.api.common.ApiException;
import com.skillswap.api.security.JwtService;
import com.skillswap.api.user.UserEntity;
import com.skillswap.api.user.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.skillswap.api.auth.AuthDtos.AuthResponse;
import static com.skillswap.api.auth.AuthDtos.LoginRequest;
import static com.skillswap.api.auth.AuthDtos.RegisterRequest;
import static com.skillswap.api.auth.AuthDtos.UserResponse;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ApiException(HttpStatus.CONFLICT, "Email already registered");
        }

        UserEntity user = userRepository.save(new UserEntity(
                request.name().trim(), email, passwordEncoder.encode(request.password())));
        return authResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        UserEntity user = userRepository.findByEmailIgnoreCase(request.email().trim())
                .filter(candidate -> passwordEncoder.matches(request.password(), candidate.getPasswordHash()))
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));
        return authResponse(user);
    }

    public UserResponse toUserResponse(UserEntity user) {
        return new UserResponse(user.getId().toString(), user.getName(), user.getEmail(), user.getXp());
    }

    private AuthResponse authResponse(UserEntity user) {
        return new AuthResponse(jwtService.createToken(user), toUserResponse(user));
    }
}
