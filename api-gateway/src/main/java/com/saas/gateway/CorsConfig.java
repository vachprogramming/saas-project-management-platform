package com.saas.gateway;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();
        
        // Allow credentials (like cookies or auth headers)
        config.setAllowCredentials(true);
        
        // Allow the React frontend origin
        config.setAllowedOrigins(Arrays.asList("http://localhost:3000"));
        
        // Allow all headers and HTTP methods
        config.addAllowedHeader("*");
        config.addAllowedMethod("*");
        
        // Apply CORS settings to all paths on the gateway
        source.registerCorsConfiguration("/**", config);
        
        return new CorsFilter(source);
    }
}
