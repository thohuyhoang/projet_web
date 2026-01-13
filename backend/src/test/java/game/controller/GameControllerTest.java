package game.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import game.controller.dto.GameMapDTO;
import game.model.GameMap;
import game.service.MapService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.Collections;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@AutoConfigureMockMvc(addFilters = false)
@WebMvcTest(GameController.class)
class GameControllerTest {

    @Autowired
    private MockMvc mockMvc; // Permet de simuler des requêtes HTTP (GET, POST...)

    @MockitoBean
    private MapService mapService; // On mock le service (pas de logique métier réelle ici)

    @Autowired
    private ObjectMapper objectMapper; // Pour convertir les objets Java en JSON

    @Test
    void testAddMap() throws Exception {
        // GIVEN
        GameMap inputMap = new GameMap();
        inputMap.setNameOfMap("New Map");

        GameMap savedMap = new GameMap();
        savedMap.setId(10L);
        savedMap.setNameOfMap("New Map");

        when(mapService.ajouterMap(any(GameMap.class))).thenReturn(savedMap);


        mockMvc.perform(post("/api/game/map")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(inputMap)))
                .andExpect(status().isOk()) // Vérifie code 200
                .andExpect(jsonPath("$.id").value(10))
                .andExpect(jsonPath("$.nameOfMap").value("New Map"));
    }

    @Test
    void testGetMap_Found() throws Exception {
        // GIVEN
        GameMap map = new GameMap();
        map.setId(1L);
        map.setNameOfMap("Existing Map");

        when(mapService.loadMap(1L)).thenReturn(map);


        mockMvc.perform(get("/api/game/map/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.nameOfMap").value("Existing Map"));
    }

    @Test
    void testGetMap_NotFound() throws Exception {
        // GIVEN - Le service renvoie null
        when(mapService.loadMap(99L)).thenReturn(null);


        mockMvc.perform(get("/api/game/map/99"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetMapList() throws Exception {

        GameMapDTO dto1 = new GameMapDTO(1L, "Map A");
        GameMapDTO dto2 = new GameMapDTO(2L, "Map B");

        when(mapService.showAllMaps()).thenReturn(Arrays.asList(dto1, dto2));


        mockMvc.perform(get("/api/game/map/mapList"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].nameOfMap").value("Map A"));
    }
}