package com.stitchify.module.user.mapper;

import com.stitchify.module.user.domain.AddressEntity;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.dto.AddressDto;
import com.stitchify.module.user.dto.UserDto;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public UserDto toUserDto(UserEntity user) {
        if (user == null) return null;
        String roleString = "customer";
        if ("ADMIN".equalsIgnoreCase(user.getRole()) || "SUPER_ADMIN".equalsIgnoreCase(user.getRole())) {
            roleString = user.getRole().toLowerCase();
        }

        return UserDto.builder()
                .id(user.getId())
                .email(user.getEmail())
                .name(user.getName())
                .avatar(user.getAvatarUrl())
                .phone(user.getPhone())
                .role(roleString)
                .createdAt(user.getCreatedAt() != null ? user.getCreatedAt().toString() : null)
                .build();
    }

    public AddressDto toAddressDto(AddressEntity address) {
        if (address == null) return null;
        return AddressDto.builder()
                .id(address.getId())
                .userId(address.getUser() != null ? address.getUser().getId() : null)
                .label(address.getLabel())
                .name(address.getName())
                .phone(address.getPhone())
                .street(address.getStreet())
                .city(address.getCity())
                .postalCode(address.getPostalCode())
                .country(address.getCountry())
                .isDefault(address.isDefault())
                .build();
    }
}
