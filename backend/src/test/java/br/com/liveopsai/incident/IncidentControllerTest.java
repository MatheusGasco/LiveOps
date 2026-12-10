
package br.com.liveopsai.incident;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(IncidentController.class)
@Import(IncidentExceptionHandler.class)
class IncidentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private GeminiService geminiService;

    @Test
    void shouldReturnAnalysisWhenRequestIsValid() throws Exception {

        String request = """
                {
                    "title": "Falha no streaming",
                    "description": "Transmissao apresenta interrupcoes.",
                    "affectedService": "Plataforma de streaming",
                    "usersAffected": "300 usuarios"
                }
                """;

        IncidentAnalysis analysis = new IncidentAnalysis(
                "Streaming",
                "ALTO",
                "Interrupcoes na transmissao.",
                "Impacto na experiencia dos usuarios.",
                "Equipe de Streaming",
                "Verificar encoder e CDN.",
                java.util.List.of("Logs do encoder")
        );

        when(geminiService.analyze(any(IncidentRequest.class)))
                .thenReturn(analysis);

        mockMvc.perform(post("/api/incidents/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.category").value("Streaming"))
                .andExpect(jsonPath("$.priority").value("ALTO"));

        verify(geminiService, times(1))
                .analyze(any(IncidentRequest.class));
    }

    @Test
    void shouldRejectBlankTitle() throws Exception {

        String request = """
                {
                    "title": "",
                    "description": "Descricao valida",
                    "affectedService": "Streaming",
                    "usersAffected": "100 usuarios"
                }
                """;

        mockMvc.perform(post("/api/incidents/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isBadRequest());

        verifyNoInteractions(geminiService);
    }

    @Test
    void shouldRejectBlankDescription() throws Exception {

        String request = """
                {
                    "title": "Falha no streaming",
                    "description": " ",
                    "affectedService": "Streaming",
                    "usersAffected": "100 usuarios"
                }
                """;

        mockMvc.perform(post("/api/incidents/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isBadRequest());

        verifyNoInteractions(geminiService);
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() throws Exception {

        String request = """
                {
                    "title": "%s",
                    "description": "Descricao valida",
                    "affectedService": "Streaming",
                    "usersAffected": "100 usuarios"
                }
                """.formatted("A".repeat(151));

        mockMvc.perform(post("/api/incidents/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isBadRequest());

        verifyNoInteractions(geminiService);
    }

    @Test
    void shouldRejectDescriptionLongerThan3000Characters() throws Exception {

        String request = """
                {
                    "title": "Falha no streaming",
                    "description": "%s",
                    "affectedService": "Streaming",
                    "usersAffected": "100 usuarios"
                }
                """.formatted("A".repeat(3001));

        mockMvc.perform(post("/api/incidents/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isBadRequest());

        verifyNoInteractions(geminiService);
    }
}
