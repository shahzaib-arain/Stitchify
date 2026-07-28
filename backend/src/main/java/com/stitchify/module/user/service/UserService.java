package com.stitchify.module.user.service;

import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.module.user.domain.AddressEntity;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.dto.AddressDto;
import com.stitchify.module.user.dto.UserDto;
import com.stitchify.module.user.mapper.UserMapper;
import com.stitchify.module.user.repository.AddressRepository;
import com.stitchify.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository    userRepository;
    private final AddressRepository addressRepository;
    private final UserMapper        userMapper;

    @Transactional(readOnly = true)
    public UserDto getUserProfile(UUID userId) {
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return userMapper.toUserDto(user);
    }

    @Transactional(readOnly = true)
    public List<AddressDto> getUserAddresses(UUID userId) {
        return addressRepository.findByUserId(userId).stream()
                .map(userMapper::toAddressDto)
                .toList();
    }

    @Transactional
    public AddressDto addAddress(UUID userId, AddressDto dto) {
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        AddressEntity entity = AddressEntity.builder()
                .user(user)
                .label(dto.getLabel())
                .name(dto.getName())
                .phone(dto.getPhone())
                .street(dto.getStreet())
                .city(dto.getCity())
                .postalCode(dto.getPostalCode())
                .country(dto.getCountry())
                .isDefault(dto.isDefault())
                .build();

        AddressEntity saved = addressRepository.save(entity);
        return userMapper.toAddressDto(saved);
    }
}
