
package br.com.liveopsai.incident;

import com.google.genai.errors.ApiException;
import com.google.genai.errors.GenAiIOException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Map;
import java.util.Locale;

@RestControllerAdvice
public class IncidentExceptionHandler {

    private static final Logger logger =
            LoggerFactory.getLogger(IncidentExceptionHandler.class);

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationError(
            MethodArgumentNotValidException exception) {

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of(
                        "error", "VALIDATION_ERROR",
                        "message", "Os dados enviados são inválidos. Verifique os campos obrigatórios e seus limites."
                ));
    }

    @ExceptionHandler(IncidentTimeoutException.class)
    public ResponseEntity<Map<String, String>> handleTimeout(
            IncidentTimeoutException exception) {

        return ResponseEntity.status(HttpStatus.GATEWAY_TIMEOUT)
                .body(Map.of(
                        "error", "TIMEOUT",
                        "message", "A análise excedeu o tempo limite. Tente novamente."
                ));
    }

    @ExceptionHandler(GenAiIOException.class)
    public ResponseEntity<Map<String, String>> handleCommunicationError(
            GenAiIOException exception) {

        logger.error("Falha de comunicação com o Gemini.", exception);

        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                        "error", "AI_SERVICE_UNAVAILABLE",
                        "message", "O serviço de análise está temporariamente indisponível. Tente novamente mais tarde."
                ));
    }

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<Map<String, String>> handleApiError(
            ApiException exception) {

        logger.error(
                "Erro na API Gemini. Código HTTP: {}, status: {}, mensagem: {}",
                exception.code(),
                exception.status(),
                exception.message()
        );

        int statusCode = exception.code();

        String details = exception.message() == null
                ? ""
                : exception.message().toLowerCase(Locale.ROOT);

        if (statusCode == 429) {

            boolean dailyQuotaExceeded =
                    details.contains("per day")
                    || details.contains("requests per day")
                    || details.contains("free_tier_requests")
                    || details.contains("current quota")
                    || details.contains("daily quota")
                    || details.contains("per_day");

            if (dailyQuotaExceeded) {

                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                        .body(Map.of(
                                "error", "AI_QUOTA_EXCEEDED",
                                "message", "O limite diário de análises por IA foi atingido. Tente novamente após a renovação da cota."
                        ));
            }

            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                    .body(Map.of(
                            "error", "AI_RATE_LIMITED",
                            "message", "O limite de requisições da inteligência artificial foi atingido. Aguarde um pouco e tente novamente."
                    ));
        }

        if (statusCode == 503) {

            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of(
                            "error", "AI_SERVICE_UNAVAILABLE",
                            "message", "O Gemini está temporariamente sobrecarregado. Tente novamente em alguns instantes."
                    ));
        }

        if (statusCode == 504) {

            return ResponseEntity.status(HttpStatus.GATEWAY_TIMEOUT)
                    .body(Map.of(
                            "error", "TIMEOUT",
                            "message", "O Gemini demorou para responder. Tente novamente em alguns instantes."
                    ));
        }

        return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                .body(Map.of(
                        "error", "AI_API_ERROR",
                        "message", "O serviço de inteligência artificial retornou um erro."
                ));
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Map<String, String>> handleAnalysisError(
            IllegalStateException exception) {

        return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                .body(Map.of(
                        "error", "ANALYSIS_ERROR",
                        "message", "Não foi possível concluir a análise do incidente."
                ));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleUnexpectedError(
            Exception exception) {

        logger.error("Erro inesperado ao processar incidente.", exception);

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                        "error", "INTERNAL_ERROR",
                        "message", "Ocorreu um erro inesperado ao processar o incidente."
                ));
    }
}
