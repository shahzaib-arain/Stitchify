package com.stitchify.module.user.dto;

import lombok.*;

import java.util.UUID;

/**
 * User DTO matching frontend User interface (user.ts):
 * export interface User { id, email, name, avatar, phone, role, createdAt }
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDto {

    private UUID   id;
    private String email;
    private String name;
    private String avatar;
    private String phone;
    private String role; // "customer" or "admin" / "super_admin"
    private String createdAt;
}
