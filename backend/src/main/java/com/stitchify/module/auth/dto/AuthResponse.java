package com.stitchify.module.auth.dto;

import com.stitchify.module.user.dto.UserDto;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {

    private String  accessToken;
    private String  refreshToken;
    private String  tokenType; // "Bearer"
    private long    expiresIn; // ms
    private UserDto user;
}
