
package br.com.liveopsai.incident;

import com.google.genai.errors.ApiException;
import com.google.genai.errors.GenAiIOException;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;

class IncidentExceptionHandlerTest {

    private final IncidentExceptionHandler handler =
            new IncidentExceptionHandler();

    @Test
    void shouldReturn400ForValidationError() {

        var response = handler.handleValidationError(
                mock(MethodArgumentNotValidException.class)
        );

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("VALIDATION_ERROR", response.getBody().get("error"));
    }

    @Test
    void shouldReturn504ForTimeout() {

        var exception = new IncidentTimeoutException(
                "Timeout de teste",
                new RuntimeException()
        );

        var response = handler.handleTimeout(exception);

        assertEquals(HttpStatus.GATEWAY_TIMEOUT, response.getStatusCode());
        assertEquals("TIMEOUT", response.getBody().get("error"));
    }

    @Test
    void shouldReturn503ForCommunicationError() {

        var response = handler.handleCommunicationError(
                mock(GenAiIOException.class)
        );

        assertEquals(HttpStatus.SERVICE_UNAVAILABLE, response.getStatusCode());
        assertEquals("AI_SERVICE_UNAVAILABLE", response.getBody().get("error"));
    }

    @Test
    void shouldReturn502ForGeminiApiError() {

        var response = handler.handleApiError(
                mock(ApiException.class)
        );

        assertEquals(HttpStatus.BAD_GATEWAY, response.getStatusCode());
        assertEquals("AI_API_ERROR", response.getBody().get("error"));
    }

    @Test
    void shouldReturn502ForAnalysisError() {

        var response = handler.handleAnalysisError(
                new IllegalStateException("Resposta inválida")
        );

        assertEquals(HttpStatus.BAD_GATEWAY, response.getStatusCode());
        assertEquals("ANALYSIS_ERROR", response.getBody().get("error"));
    }

    @Test
    void shouldReturn500ForUnexpectedError() {

        var response = handler.handleUnexpectedError(
                new RuntimeException("Erro inesperado")
        );

        assertEquals(
                HttpStatus.INTERNAL_SERVER_ERROR,
                response.getStatusCode()
        );

        assertEquals("INTERNAL_ERROR", response.getBody().get("error"));
    }
}
