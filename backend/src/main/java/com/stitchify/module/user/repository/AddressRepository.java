package com.stitchify.module.user.repository;

import com.stitchify.module.user.domain.AddressEntity;
import com.stitchify.module.user.domain.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AddressRepository extends JpaRepository<AddressEntity, UUID> {

    List<AddressEntity> findByUser(UserEntity user);

    List<AddressEntity> findByUserId(UUID userId);
}
