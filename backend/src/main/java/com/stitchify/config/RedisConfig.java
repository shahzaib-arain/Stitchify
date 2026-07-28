package com.stitchify.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.springframework.cache.CacheManager;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

/**
 * Simple in-memory cache configuration.
 * Redis has been removed; caching uses ConcurrentMapCacheManager (JVM-local).
 * For production with Redis, swap this bean for a RedisCacheManager.
 */
@Configuration
public class RedisConfig {

    @Bean
    @Primary
    public CacheManager cacheManager() {
        return new ConcurrentMapCacheManager(
                "products",
                "product-detail",
                "categories",
                "stickers",
                "design-areas",
                "prompt-counts"
        );
    }

    /**
     * Shared ObjectMapper with Java 8 date/time support — used throughout the app.
     */
    @Bean
    public ObjectMapper redisObjectMapper() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.registerModule(new JavaTimeModule());
        mapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
        return mapper;
    }
}
