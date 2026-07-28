package com.stitchify.module.auth.service;

import com.stitchify.common.exception.BadRequestException;
import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.module.auth.domain.RefreshTokenEntity;
import com.stitchify.module.auth.dto.AuthResponse;
import com.stitchify.module.auth.dto.LoginRequest;
import com.stitchify.module.auth.dto.RefreshTokenRequest;
import com.stitchify.module.auth.dto.RegisterRequest;
import com.stitchify.module.auth.repository.RefreshTokenRepository;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.mapper.UserMapper;
import com.stitchify.module.user.repository.UserRepository;
import com.stitchify.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository         userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtTokenProvider       tokenProvider;
    private final PasswordEncoder        passwordEncoder;
    private final UserMapper             userMapper;

    @Transactional
    public AuthResponse login(LoginRequest request) {
        UserEntity user = userRepository.findByEmail(request.getUsername().toLowerCase())
                .orElseThrow(() -> new BadRequestException("Invalid email or password."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadRequestException("Invalid email or password.");
        }

        if (!user.isActive()) {
            throw new BadRequestException("User account is disabled.");
        }

        return createAuthResponse(user);
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail().toLowerCase())) {
            throw new BadRequestException("Email address is already in use.");
        }

        UserEntity user = UserEntity.builder()
                .email(request.getEmail().toLowerCase())
                .name(request.getName())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role("USER")
                .active(true)
                .build();

        UserEntity saved = userRepository.save(user);
        log.info("Registered new user: {}", saved.getEmail());

        return createAuthResponse(saved);
    }

    @Transactional
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        String token = request.getRefreshToken();
        if (!tokenProvider.validateToken(token)) {
            throw new BadRequestException("Invalid or expired refresh token.");
        }

        UUID userId = tokenProvider.getUserIdFromToken(token);
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        return createAuthResponse(user);
    }

    private AuthResponse createAuthResponse(UserEntity user) {
        String accessToken  = tokenProvider.generateAccessToken(user.getId(), user.getRole());
        String refreshToken = tokenProvider.generateRefreshToken(user.getId());

        // Save refresh token entity
        RefreshTokenEntity entity = RefreshTokenEntity.builder()
                .user(user)
                .tokenHash(refreshToken)
                .expiryDate(Instant.now().plusMillis(tokenProvider.getRefreshExpirationMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(entity);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(tokenProvider.getAccessExpirationMs())
                .user(userMapper.toUserDto(user))
                .build();
    }
}
