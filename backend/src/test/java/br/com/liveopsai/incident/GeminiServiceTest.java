
package br.com.liveopsai.incident;

import com.google.genai.errors.GenAiIOException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import tools.jackson.databind.json.JsonMapper;

import java.net.SocketTimeoutException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

class GeminiServiceTest {

    private GeminiClient geminiClient;
    private GeminiService geminiService;

    @BeforeEach
    void setUp() {
        geminiClient = mock(GeminiClient.class);

        geminiService = new GeminiService(
                geminiClient,
                "gemini-3.8-flash",
                JsonMapper.builder().build()
        );
    }

    @Test
    void shouldAnalyzeIncidentSuccessfully() {

        String jsonResponse = """
            {
                "category": "Streaming",
                "priority": "ALTO",
                "summary": "Falha na transmissão.",
                "impact": "Degradação da experiência dos espectadores.",
                "responsibleTeam": "Operações de Streaming",
                "initialAction": "Verificar a estabilidade da transmissão.",
                "missingInformation": ["Logs do encoder"]
            }
            """;

        when(geminiClient.generateContent(anyString(), anyString()))
                .thenReturn(jsonResponse);

        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "Interrupções frequentes na transmissão.",
                "Plataforma de streaming",
                "300 espectadores"
        );

        IncidentAnalysis result = geminiService.analyze(request);

        assertNotNull(result);
        assertEquals("Streaming", result.category());
        assertEquals("ALTO", result.priority());
        assertEquals("Operações de Streaming", result.responsibleTeam());
        assertEquals(1, result.missingInformation().size());

        verify(geminiClient).generateContent(
                eq("gemini-3.8-flash"),
                anyString()
        );
    }

    @Test
    void shouldRejectEmptyGeminiResponse() {

        when(geminiClient.generateContent(anyString(), anyString()))
                .thenReturn("");

        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "Interrupções na transmissão.",
                null,
                null
        );

        assertThrows(
                IllegalStateException.class,
                () -> geminiService.analyze(request)
        );
    }

    @Test
    void shouldRejectInvalidJsonResponse() {

        when(geminiClient.generateContent(anyString(), anyString()))
                .thenReturn("{ resposta inválida }");

        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "Interrupções na transmissão.",
                null,
                null
        );

        assertThrows(
                IllegalStateException.class,
                () -> geminiService.analyze(request)
        );
    }

    @Test
    void shouldConvertTimeoutIntoIncidentTimeoutException() {

        GenAiIOException timeoutException = mock(GenAiIOException.class);

        when(timeoutException.getCause())
                .thenReturn(new SocketTimeoutException());

        when(geminiClient.generateContent(anyString(), anyString()))
                .thenThrow(timeoutException);

        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "Interrupções na transmissão.",
                null,
                null
        );

        assertThrows(
                IncidentTimeoutException.class,
                () -> geminiService.analyze(request)
        );
    }
}
