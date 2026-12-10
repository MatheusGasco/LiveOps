
package br.com.liveopsai.incident;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record IncidentRequest(

    @NotBlank(message = "O título do incidente é obrigatório.")
    @Size(max = 150)
    String title,

    @NotBlank(message = "A descrição do incidente é obrigatória.")
    @Size(max = 3000)
    String description,

    @Size(max = 150)
    String affectedService,

    @Size(max = 100)
    String usersAffected

) {}
