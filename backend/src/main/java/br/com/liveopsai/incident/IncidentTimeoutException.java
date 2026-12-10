package br.com.liveopsai.incident;

public class IncidentTimeoutException extends RuntimeException {

    public IncidentTimeoutException(String message, Throwable cause) {
        super(message, cause);
    }
}