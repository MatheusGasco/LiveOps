
package br.com.liveopsai.incident;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.HttpOptions;
import com.google.genai.errors.GenAiIOException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class GoogleGeminiClient implements GeminiClient {

    private final Client client;

    public GoogleGeminiClient(
            @Value("${gemini.api.key}") String apiKey) {

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "A chave da API do Gemini não foi configurada."
            );
        }

        this.client = Client.builder()
                .apiKey(apiKey)
                .httpOptions(
                        HttpOptions.builder()
                                .timeout(60000)
                                .build()
                )
                .build();
    }

    @Override
    public String generateContent(String model, String prompt) {

        GenerateContentResponse response = client.models.generateContent(
                model,
                prompt,
                null
        );

        return response.text();
    }
}
