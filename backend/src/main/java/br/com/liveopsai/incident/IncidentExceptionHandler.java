
package br.com.liveopsai.incident;

import com.google.genai.errors.ApiException;
import com.google.genai.errors.GenAiIOException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class IncidentExceptionHandler {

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

        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                    "error", "AI_SERVICE_UNAVAILABLE",
                    "message", "O serviço de análise está temporariamente indisponível."
                ));
    }

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<Map<String, String>> handleApiError(
            ApiException exception) {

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

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "error", "INTERNAL_ERROR",
                    "message", "Ocorreu um erro inesperado ao processar o incidente."
                ));
    }
}
