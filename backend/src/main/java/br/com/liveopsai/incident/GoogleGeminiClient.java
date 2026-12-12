
package br.com.liveopsai.incident;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.HttpOptions;
import com.google.genai.errors.ApiException;
import com.google.genai.errors.GenAiIOException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class GoogleGeminiClient implements GeminiClient {

    private static final int MAX_ATTEMPTS = 3;
    private static final long INITIAL_DELAY_MS = 1000;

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

        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {

            try {

                GenerateContentResponse response =
                        client.models.generateContent(
                                model,
                                prompt,
                                null
                        );

                return response.text();

            } catch (ApiException exception) {

                // Erros 429 não são repetidos.
                // Erros 503 podem ser temporários.
                boolean retryable =
                        Integer.valueOf(503).equals(exception.code());

                if (!retryable || attempt == MAX_ATTEMPTS) {
                    throw exception;
                }

                waitBeforeRetry(attempt);

            } catch (GenAiIOException exception) {

                if (isTimeout(exception) || attempt == MAX_ATTEMPTS) {
                    throw exception;
                }

                waitBeforeRetry(attempt);
            }
        }

        throw new IllegalStateException(
                "Não foi possível concluir a comunicação com o Gemini."
        );
    }

    private void waitBeforeRetry(int attempt) {

        long delay = INITIAL_DELAY_MS * attempt;

        try {

            Thread.sleep(delay);

        } catch (InterruptedException exception) {

            Thread.currentThread().interrupt();

            throw new IllegalStateException(
                    "A tentativa de comunicação com o Gemini foi interrompida.",
                    exception
            );
        }
    }

    private boolean isTimeout(Throwable exception) {

        Throwable current = exception;

        while (current != null) {

            if (current instanceof java.net.SocketTimeoutException
                    || current instanceof java.net.http.HttpTimeoutException
                    || current instanceof java.util.concurrent.TimeoutException) {
                return true;
            }

            current = current.getCause();
        }

        return false;
    }
}
