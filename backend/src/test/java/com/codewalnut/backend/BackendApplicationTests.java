
package com.codewalnut.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class BackendApplicationTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void contextLoads() {
	}

	@Test
	void searchEndpointReturnsSuccess() throws Exception {
		mockMvc.perform(get("/api/products/search"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items").isArray())
				.andExpect(jsonPath("$.page").value(0))
				.andExpect(jsonPath("$.size").value(20));
	}

	@Test
	void searchReturnsFourActiveAlphaProducts() throws Exception {
		mockMvc.perform(get("/api/products/search")
						.param("q", "alpha"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.total").value(4))
				.andExpect(jsonPath("$.items.length()").value(4));
	}

	@Test
	void categoryFilterReturnsOnlyTools() throws Exception {
		mockMvc.perform(get("/api/products/search")
						.param("q", "alpha")
						.param("category", "TOOLS"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.total").value(3))
				.andExpect(jsonPath("$.items[0].category").value("TOOLS"));
	}

	@Test
	void specialCharactersAreSearchedLiterally() throws Exception {
		mockMvc.perform(get("/api/products/search")
						.param("q", "A+B"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.total").value(1))
				.andExpect(jsonPath("$.items[0].name").value("A+B Adapter"));
	}

	@Test
	void invalidCategoryReturnsBadRequest() throws Exception {
		mockMvc.perform(get("/api/products/search")
						.param("category", "INVALID"))
				.andExpect(status().isBadRequest());
	}

}
