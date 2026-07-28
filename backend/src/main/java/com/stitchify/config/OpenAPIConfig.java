package com.stitchify.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * OpenAPI / Swagger UI configuration.
 * JWT Bearer authentication scheme added globally.
 */
@Configuration
public class OpenAPIConfig {

    @Bean
    public OpenAPI stitchifyOpenAPI() {
        final String securitySchemeName = "bearerAuth";

        return new OpenAPI()
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                .components(new Components()
                        .addSecuritySchemes(securitySchemeName, new SecurityScheme()
                                .name(securitySchemeName)
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")
                                .description("Enter your JWT Bearer token in the format: Bearer {token}")))
                .info(new Info()
                        .title("Stitchify API")
                        .description("Production-grade REST API for Stitchify — " +
                                     "AI-powered premium clothing customization platform. " +
                                     "Supports product browsing, 3D customizer, COD orders, " +
                                     "sticker library, and AI design generation.")
                        .version("v1.0.0")
                        .contact(new Contact()
                                .name("Stitchify Engineering")
                                .email("engineering@stitchify.com"))
                        .license(new License()
                                .name("Proprietary")
                                .url("https://stitchify.com")));
    }
}
