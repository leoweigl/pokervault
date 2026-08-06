package dev.weigl.pokervault;

import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.boot.info.BuildProperties;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class VersionController {

    private final ObjectProvider<BuildProperties> buildProperties;

    public VersionController(ObjectProvider<BuildProperties> buildProperties) {
        this.buildProperties = buildProperties;
    }

    @GetMapping("/api/version")
    public Map<String, String> version() {
        BuildProperties properties = buildProperties.getIfAvailable();
        String version = properties != null ? properties.getVersion() : "dev";
        return Map.of("version", version);
    }
}
