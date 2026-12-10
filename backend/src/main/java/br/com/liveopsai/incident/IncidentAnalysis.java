
package br.com.liveopsai.incident;

import java.util.List;

public record IncidentAnalysis(
    String category,
    String priority,
    String summary,
    String impact,
    String responsibleTeam,
    String initialAction,
    List<String> missingInformation
) {}
