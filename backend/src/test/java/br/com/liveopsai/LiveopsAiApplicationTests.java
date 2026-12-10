
package br.com.liveopsai;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = {
    "gemini.api.key=test-api-key",
    "gemini.model=gemini-3.8-flash"
})
class LiveopsAiApplicationTests {

    @Test
    void contextLoads() {
    }

}
