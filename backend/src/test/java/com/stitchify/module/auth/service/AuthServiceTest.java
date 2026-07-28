package com.stitchify.module.auth.service;

import com.stitchify.common.exception.BadRequestException;
import com.stitchify.module.auth.dto.AuthResponse;
import com.stitchify.module.auth.dto.LoginRequest;
import com.stitchify.module.auth.dto.RegisterRequest;
import com.stitchify.module.auth.repository.RefreshTokenRepository;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.dto.UserDto;
import com.stitchify.module.user.mapper.UserMapper;
import com.stitchify.module.user.repository.UserRepository;
import com.stitchify.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository         userRepository;
    @Mock private RefreshTokenRepository refreshTokenRepository;
    @Mock private JwtTokenProvider       tokenProvider;
    @Mock private PasswordEncoder        passwordEncoder;
    @Mock private UserMapper             userMapper;

    @InjectMocks
    private AuthService authService;

    private UserEntity user;

    @BeforeEach
    void setUp() {
        user = UserEntity.builder()
                .id(UUID.randomUUID())
                .email("test@example.com")
                .passwordHash("hashedPass")
                .name("Test User")
                .role("USER")
                .active(true)
                .build();
    }

    @Test
    @DisplayName("Should successfully authenticate valid credentials")
    void login_Success() {
        LoginRequest req = new LoginRequest("test@example.com", "password123");

        given(userRepository.findByEmail("test@example.com")).willReturn(Optional.of(user));
        given(passwordEncoder.matches("password123", "hashedPass")).willReturn(true);
        given(tokenProvider.generateAccessToken(any(), any())).willReturn("access.jwt.token");
        given(tokenProvider.generateRefreshToken(any())).willReturn("refresh.jwt.token");
        given(tokenProvider.getAccessExpirationMs()).willReturn(900000L);
        given(userMapper.toUserDto(any())).willReturn(UserDto.builder().email("test@example.com").build());

        AuthResponse response = authService.login(req);

        assertThat(response).isNotNull();
        assertThat(response.getAccessToken()).isEqualTo("access.jwt.token");
        assertThat(response.getRefreshToken()).isEqualTo("refresh.jwt.token");
        assertThat(response.getUser().getEmail()).isEqualTo("test@example.com");
    }

    @Test
    @DisplayName("Should throw BadRequestException for invalid password")
    void login_InvalidPassword() {
        LoginRequest req = new LoginRequest("test@example.com", "wrongpass");

        given(userRepository.findByEmail("test@example.com")).willReturn(Optional.of(user));
        given(passwordEncoder.matches("wrongpass", "hashedPass")).willReturn(false);

        assertThatThrownBy(() -> authService.login(req))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("Invalid email or password");
    }

    @Test
    @DisplayName("Should register new user successfully")
    void register_Success() {
        RegisterRequest req = RegisterRequest.builder()
                .email("new@example.com")
                .name("New User")
                .password("password123")
                .build();

        given(userRepository.existsByEmail("new@example.com")).willReturn(false);
        given(passwordEncoder.encode("password123")).willReturn("encodedPass");
        given(userRepository.save(any())).willReturn(user);
        given(tokenProvider.generateAccessToken(any(), any())).willReturn("access.jwt.token");
        given(tokenProvider.generateRefreshToken(any())).willReturn("refresh.jwt.token");

        AuthResponse response = authService.register(req);

        assertThat(response).isNotNull();
        verify(userRepository).save(any());
    }

    @Test
    @DisplayName("Should throw BadRequestException if registering duplicate email")
    void register_DuplicateEmail() {
        RegisterRequest req = RegisterRequest.builder().email("test@example.com").build();
        given(userRepository.existsByEmail("test@example.com")).willReturn(true);

        assertThatThrownBy(() -> authService.register(req))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("already in use");
    }
}
