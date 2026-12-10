
package br.com.liveopsai.incident;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class IncidentRequestTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    @BeforeAll
    static void setUp() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @AfterAll
    static void tearDown() {
        factory.close();
    }

    @Test
    void shouldAcceptValidRequest() {
        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "Transmissao apresenta interrupcoes.",
                "Plataforma de streaming",
                "300 usuarios"
        );

        assertTrue(validator.validate(request).isEmpty());
    }

    @Test
    void shouldRejectBlankTitle() {
        IncidentRequest request = new IncidentRequest(
                " ",
                "Descricao valida",
                "Streaming",
                "100 usuarios"
        );

        assertFalse(validator.validate(request).isEmpty());
    }

    @Test
    void shouldRejectBlankDescription() {
        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "",
                "Streaming",
                "100 usuarios"
        );

        assertFalse(validator.validate(request).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        IncidentRequest request = new IncidentRequest(
                "A".repeat(151),
                "Descricao valida",
                "Streaming",
                "100 usuarios"
        );

        assertFalse(validator.validate(request).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan3000Characters() {
        IncidentRequest request = new IncidentRequest(
                "Falha no streaming",
                "A".repeat(3001),
                "Streaming",
                "100 usuarios"
        );

        assertFalse(validator.validate(request).isEmpty());
    }
}
