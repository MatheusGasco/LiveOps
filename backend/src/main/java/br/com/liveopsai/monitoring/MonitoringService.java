
package br.com.liveopsai.monitoring;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.Instant;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class MonitoringService {

    private final HttpClient httpClient;
    private final List<Target> targets;
    private final long timeoutMs;

    public MonitoringService(
            @Value("${monitoring.timeout-ms:10000}") long timeoutMs,
            @Value("${monitoring.targets[0].system}") String system0,
            @Value("${monitoring.targets[0].component}") String component0,
            @Value("${monitoring.targets[0].url}") String url0,
            @Value("${monitoring.targets[1].system}") String system1,
            @Value("${monitoring.targets[1].component}") String component1,
            @Value("${monitoring.targets[1].url}") String url1) {

        this.timeoutMs = timeoutMs;

        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofMillis(timeoutMs))
                .followRedirects(HttpClient.Redirect.NORMAL)
                .build();

        this.targets = List.of(
                new Target(system0, component0, url0),
                new Target(system1, component1, url1)
        );
    }

    public List<SystemCheck> scan() {
        return targets.stream()
                .map(this::check)
                .toList();
    }

    private SystemCheck check(Target target) {
        Instant checkedAt = Instant.now();
        long start = System.nanoTime();

        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(target.url()))
                    .timeout(Duration.ofMillis(timeoutMs))
                    .header("User-Agent", "LiveOpsAI-Monitor/1.0")
                    .GET()
                    .build();

            HttpResponse<Void> response = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.discarding()
            );

            long responseTime = Duration.ofNanos(
                    System.nanoTime() - start
            ).toMillis();

            int statusCode = response.statusCode();
            boolean available = statusCode >= 200 && statusCode < 400;

            return new SystemCheck(
                    target.system(),
                    target.component(),
                    target.url(),
                    available ? "ONLINE" : "OFFLINE",
                    statusCode,
                    responseTime,
                    available
                            ? "Serviço respondeu normalmente."
                            : "Serviço retornou um erro HTTP.",
                    checkedAt
            );

        } catch (Exception exception) {
            long responseTime = Duration.ofNanos(
                    System.nanoTime() - start
            ).toMillis();

            return new SystemCheck(
                    target.system(),
                    target.component(),
                    target.url(),
                    "OFFLINE",
                    0,
                    responseTime,
                    "Não foi possível estabelecer comunicação com o serviço.",
                    checkedAt
            );
        }
    }

    private record Target(
            String system,
            String component,
            String url
    ) {
    }
}
