package com.techvisit.config;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import org.springframework.boot.EnvironmentPostProcessor;
import org.springframework.boot.SpringApplication;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.Profiles;

/**
 * Loads optional local {@code .env*} files into the Spring environment at lowest precedence
 * so IDE launchers, {@code mvn spring-boot:run}, and {@code mvn test} work locally when
 * gitignored env files exist on disk, while production env vars and CLI arguments always win.
 */
public class DotEnvEnvironmentPostProcessor implements EnvironmentPostProcessor {

    private static final String PROPERTY_SOURCE_NAME = "techvisitDotEnv";
    private static final List<Path> DEFAULT_BASE_DIRS = List.of(
            Path.of(""),
            Path.of("backend"),
            Path.of("..")
    );
    private static final Set<String> TEST_SHARED_LOCAL_KEYS = Set.of(
            "DB_HOST",
            "DB_PORT",
            "DB_USERNAME",
            "DB_PASSWORD",
            "TEST_DB_NAME"
    );

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        if (environment.getPropertySources().contains(PROPERTY_SOURCE_NAME)) {
            return;
        }
        boolean isTestProfile = environment.acceptsProfiles(Profiles.of("test"));
        Map<String, Object> parsed = loadPropertiesForEnvironment(isTestProfile, DEFAULT_BASE_DIRS);
        if (!parsed.isEmpty()) {
            environment.getPropertySources().addLast(new MapPropertySource(PROPERTY_SOURCE_NAME, parsed));
        }
    }

    static Map<String, Object> loadPropertiesForEnvironment(boolean isTestProfile, List<Path> baseDirs) {
        Map<String, Object> resolved = new LinkedHashMap<>();
        if (isTestProfile) {
            // In test mode, only inherit shared local MySQL host/credentials from .env.local (never DB_URL/secrets),
            // and never read .env so production/Railway URLs cannot leak into automated tests.
            findFirstFile(".env.local", baseDirs).ifPresent(localFile -> {
                for (Map.Entry<String, Object> entry : parseDotEnv(localFile).entrySet()) {
                    if (TEST_SHARED_LOCAL_KEYS.contains(entry.getKey())) {
                        resolved.put(entry.getKey(), entry.getValue());
                    }
                }
            });
            findFirstFile(".env.test", baseDirs).ifPresent(testFile -> resolved.putAll(parseDotEnv(testFile)));
            return resolved;
        }

        Optional<Path> localFile = findFirstFile(".env.local", baseDirs);
        if (localFile.isPresent()) {
            resolved.putAll(parseDotEnv(localFile.get()));
            return resolved;
        }

        findFirstFile(".env", baseDirs).ifPresent(envFile -> resolved.putAll(parseDotEnv(envFile)));
        return resolved;
    }

    private static Optional<Path> findFirstFile(String fileName, List<Path> baseDirs) {
        for (Path baseDir : baseDirs) {
            Path candidate = baseDir.resolve(fileName).normalize();
            if (Files.isRegularFile(candidate)) {
                return Optional.of(candidate);
            }
        }
        return Optional.empty();
    }

    public static Map<String, Object> parseDotEnv(Path file) {
        Map<String, Object> values = new LinkedHashMap<>();
        try {
            for (String rawLine : Files.readAllLines(file, StandardCharsets.UTF_8)) {
                String line = rawLine.trim();
                if (line.isEmpty() || line.startsWith("#")) {
                    continue;
                }
                if (line.startsWith("export ")) {
                    line = line.substring(7).trim();
                }
                int eqIndex = line.indexOf('=');
                if (eqIndex <= 0) {
                    continue;
                }
                String key = line.substring(0, eqIndex).trim();
                String value = line.substring(eqIndex + 1).trim();
                if ((value.startsWith("\"") && value.endsWith("\"") && value.length() >= 2)
                        || (value.startsWith("'") && value.endsWith("'") && value.length() >= 2)) {
                    value = value.substring(1, value.length() - 1);
                }
                if (!key.isEmpty()) {
                    values.put(key, value);
                }
            }
        } catch (IOException ignored) {
            // Leave environment unchanged if optional .env cannot be read
        }
        return values;
    }
}
