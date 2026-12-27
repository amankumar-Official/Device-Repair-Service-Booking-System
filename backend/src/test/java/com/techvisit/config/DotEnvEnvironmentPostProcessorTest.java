package com.techvisit.config;

import static org.assertj.core.api.Assertions.assertThat;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.PropertiesPropertySourceLoader;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.PropertySource;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mock.env.MockEnvironment;

class DotEnvEnvironmentPostProcessorTest {

    @Test
    void nonTestRunPrefersDotEnvLocalOverDotEnv(@TempDir Path tempDir) throws Exception {
        Files.writeString(tempDir.resolve(".env"), """
                DB_URL=jdbc:mysql://railway.example:3306/prod_db
                DB_USERNAME=prod_user
                TECHVISIT_CORS_ALLOWED_ORIGINS=https://prod.example
                """);
        Files.writeString(tempDir.resolve(".env.local"), """
                DB_URL=jdbc:mysql://localhost:3306/techvisit_db
                DB_USERNAME=local_user
                TECHVISIT_CORS_ALLOWED_ORIGINS=http://localhost:4200
                """);

        Map<String, Object> loaded = DotEnvEnvironmentPostProcessor
                .loadPropertiesForEnvironment(false, List.of(tempDir));

        assertThat(loaded)
                .containsEntry("DB_URL", "jdbc:mysql://localhost:3306/techvisit_db")
                .containsEntry("DB_USERNAME", "local_user")
                .containsEntry("TECHVISIT_CORS_ALLOWED_ORIGINS", "http://localhost:4200");
    }

    @Test
    void nonTestRunFallsBackToDotEnvWhenDotEnvLocalIsAbsent(@TempDir Path tempDir) throws Exception {
        Files.writeString(tempDir.resolve(".env"), """
                DB_URL=jdbc:mysql://fallback:3306/db
                DB_USERNAME=fallback_user
                """);

        Map<String, Object> loaded = DotEnvEnvironmentPostProcessor
                .loadPropertiesForEnvironment(false, List.of(tempDir));

        assertThat(loaded)
                .containsEntry("DB_URL", "jdbc:mysql://fallback:3306/db")
                .containsEntry("DB_USERNAME", "fallback_user");
    }

    @Test
    void testProfileIgnoresProductionDotEnvAndLocalUrlsAndAppliesDotEnvTest(@TempDir Path tempDir) throws Exception {
        Files.writeString(tempDir.resolve(".env"), """
                DB_URL=jdbc:mysql://railway.example:3306/prod_db
                DB_USERNAME=prod_user
                DB_PASSWORD=prod_pass
                """);
        Files.writeString(tempDir.resolve(".env.local"), """
                DB_URL=jdbc:mysql://localhost:3306/techvisit_db
                DB_HOST=127.0.0.1
                DB_PORT=3306
                DB_USERNAME=local_user
                DB_PASSWORD=local_pass
                TECHVISIT_JWT_SECRET=should-not-leak-into-tests
                TECHVISIT_BOOTSTRAP_ADMIN_EMAIL=admin@local.test
                """);
        Files.writeString(tempDir.resolve(".env.test"), """
                TEST_DB_NAME=techvisit_test_db
                DB_HOST=localhost
                """);

        Map<String, Object> loaded = DotEnvEnvironmentPostProcessor
                .loadPropertiesForEnvironment(true, List.of(tempDir));

        assertThat(loaded)
                .containsEntry("DB_HOST", "localhost")
                .containsEntry("DB_PORT", "3306")
                .containsEntry("DB_USERNAME", "local_user")
                .containsEntry("DB_PASSWORD", "local_pass")
                .containsEntry("TEST_DB_NAME", "techvisit_test_db")
                .doesNotContainKey("DB_URL")
                .doesNotContainKey("TECHVISIT_JWT_SECRET")
                .doesNotContainKey("TECHVISIT_BOOTSTRAP_ADMIN_EMAIL");
    }

    @Test
    void postProcessorRespectsExplicitEnvironmentVariables() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("DB_URL", "jdbc:mysql://explicit-env:3306/app");

        new DotEnvEnvironmentPostProcessor().postProcessEnvironment(env, new SpringApplication());

        assertThat(env.getProperty("DB_URL")).isEqualTo("jdbc:mysql://explicit-env:3306/app");
    }

    @Test
    void applicationPropertiesUsesRailwayEnvVarsInProductionAndLocalFallbackWhenUnset() throws Exception {
        List<PropertySource<?>> docs = new PropertiesPropertySourceLoader()
                .load("application.properties", new ClassPathResource("application.properties"));
        PropertySource<?> mainProps = docs.get(0);

        ConfigurableEnvironment prodEnv = new StandardEnvironment();
        prodEnv.getPropertySources().addFirst(mainProps);
        prodEnv.getPropertySources().addFirst(new MapPropertySource("railwayEnv", Map.of(
                "PORT", "9090",
                "DB_URL", "jdbc:mysql://railway.internal:3306/techvisit_db",
                "DB_USERNAME", "railway_user",
                "DB_PASSWORD", "railway_pass"
        )));

        assertThat(prodEnv.getProperty("server.port")).isEqualTo("9090");
        assertThat(prodEnv.getProperty("spring.datasource.url"))
                .isEqualTo("jdbc:mysql://railway.internal:3306/techvisit_db");
        assertThat(prodEnv.getProperty("spring.datasource.username")).isEqualTo("railway_user");
        assertThat(prodEnv.getProperty("spring.datasource.password")).isEqualTo("railway_pass");
        assertThat(prodEnv.getProperty("techvisit.cors.allowed-origins"))
                .isEqualTo("https://techvisit.vercel.app/");

        ConfigurableEnvironment fallbackEnv = new StandardEnvironment();
        fallbackEnv.getPropertySources().addFirst(mainProps);
        assertThat(fallbackEnv.getProperty("spring.datasource.url"))
                .isEqualTo("jdbc:mysql://localhost:3306/techvisit_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&connectionTimeZone=UTC&characterEncoding=utf8");
        assertThat(fallbackEnv.getProperty("spring.datasource.username")).isEmpty();
        assertThat(fallbackEnv.getProperty("spring.datasource.password")).isEmpty();
    }
}
