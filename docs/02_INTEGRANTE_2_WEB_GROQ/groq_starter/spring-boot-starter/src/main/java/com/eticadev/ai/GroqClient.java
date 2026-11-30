package com.eticadev.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Map;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

/**
 * Adaptador interno: solo genera borradores estructurados.
 * NO califica usuarios, NO otorga XP, NO descuenta energía.
 * Spring Boot debe validar semánticamente, persistir y filtrar respuestas correctas.
 */
@Component
public class GroqClient {
    private final RestClient http;
    private final ObjectMapper mapper;
    private final GroqProperties config;

    public GroqClient(RestClient.Builder builder, ObjectMapper mapper, GroqProperties config) {
        if (config.apiKey() == null || config.apiKey().isBlank()) {
            throw new IllegalStateException("Falta configurar GROQ_API_KEY en el backend");
        }
        this.mapper = mapper;
        this.config = config;
        this.http = builder.baseUrl("https://api.groq.com/openai/v1")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + config.apiKey())
                .build();
    }

    public JsonNode generateQuiz(String approvedLessonText, int itemCount) {
        if (itemCount != 5 && itemCount != 8) {
            throw new IllegalArgumentException("El quiz debe tener 5 u 8 preguntas");
        }
        String instructions = "Genera exactamente " + itemCount + " preguntas de opción múltiple "
            + "sobre el contenido proporcionado, en español claro. Cada pregunta tendrá exactamente "
            + "cuatro opciones distintas, índice correcto 0..3 y explicación fundamentada en el contenido. "
            + "No uses hechos no contenidos en el material. No inventes respuestas. Devuelve solo datos del esquema.";
        JsonNode draft = invoke(instructions, approvedLessonText, "quiz_draft_v1", "groq/quiz-draft.schema.json");
        JsonNode qs = draft.path("questions");
        if (!qs.isArray() || qs.size() != itemCount) {
            throw new IllegalStateException("Número de preguntas no válido");
        }
        for (JsonNode q : qs) {
            JsonNode options = q.path("options");
            int answer = q.path("correctIndex").asInt(-1);
            if (!options.isArray() || options.size() != 4 || answer < 0 || answer > 3) {
                throw new IllegalStateException("Opciones o índice correcto inválidos");
            }
            // PENDIENTE: validar duplicados, longitud, pertinencia y exactitud educativa.
        }
        return draft; // Solo borrador INTERNO. Nunca entregar este JSON al frontend.
    }

    public JsonNode generateTerms(String approvedLessonText, int termCount) {
        if (termCount != 5 && termCount != 6) {
            throw new IllegalArgumentException("Se esperan 5 (ahorcado) o 6 (sopa) términos");
        }
        String instructions = "Genera exactamente " + termCount + " conceptos y pistas "
            + "basados SOLO en el material educativo. Evita nombres personales y términos ofensivos. "
            + "Las pistas no deben revelar literalmente la respuesta. Devuelve solo el esquema.";
        JsonNode draft = invoke(instructions, approvedLessonText, "terms_draft_v1", "groq/terms-draft.schema.json");
        if (!draft.path("terms").isArray() || draft.path("terms").size() != termCount) {
            throw new IllegalStateException("Cantidad de términos no válida");
        }
        return draft; // Solo términos; la grilla/estado del juego los construye el servidor.
    }

    private JsonNode invoke(String systemPrompt, String curatedContent, String name, String schemaPath) {
        try {
            JsonNode schema;
            try (InputStream stream = new ClassPathResource(schemaPath).getInputStream()) {
                schema = mapper.readTree(stream);
            }
            Map<String, Object> format = Map.of(
                "type", "json_schema",
                "json_schema", Map.of("name", name, "strict", true, "schema", schema));
            Map<String, Object> payload = Map.of(
                "model", config.model(),
                "temperature", 0.2,
                "messages", List.of(
                    Map.of("role", "system", "content", systemPrompt),
                    Map.of("role", "user", "content", curatedContent)),
                "response_format", format);
            JsonNode response = http.post().uri("/chat/completions")
                .contentType(MediaType.APPLICATION_JSON)
                .body(payload)
                .retrieve().body(JsonNode.class);
            if (response == null) throw new IllegalStateException("Groq no respondió");
            String content = response.path("choices").path(0).path("message").path("content").asText("");
            if (content.isBlank()) throw new IllegalStateException("Respuesta vacía de Groq");
            return mapper.readTree(content);
        } catch (IOException exception) {
            throw new IllegalStateException("No se pudo leer el esquema o la respuesta", exception);
        }
    }
}
