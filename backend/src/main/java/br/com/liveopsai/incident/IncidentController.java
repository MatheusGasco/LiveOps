
package br.com.liveopsai.incident;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/incidents")
@CrossOrigin(origins = "http://localhost:5173")
public class IncidentController {

    private final GeminiService geminiService;

    public IncidentController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<IncidentAnalysis> analyze(
            @Valid @RequestBody IncidentRequest request) {

        System.out.println("INCIDENTE RECEBIDO: " + request);

        IncidentAnalysis analysis = geminiService.analyze(request);

        return ResponseEntity.ok(analysis);
    }
}
