
package br.com.liveopsai.monitoring;

import java.time.Instant;

public record SystemCheck(
        String system,
        String component,
        String url,
        String status,
        int httpStatus,
        long responseTimeMs,
        String message,
        Instant checkedAt
) {
}
