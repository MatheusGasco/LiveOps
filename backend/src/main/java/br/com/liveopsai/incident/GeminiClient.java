package br.com.liveopsai.incident;

public interface GeminiClient {

    String generateContent(String model, String prompt);
}