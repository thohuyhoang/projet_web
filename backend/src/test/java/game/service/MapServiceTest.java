package game.service;

import game.controller.dto.GameMapDTO;
import game.model.GameMap;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MapServiceTest {

    @Mock
    private MapCrudRepository mapCrudRepository; // On mock la base de données

    @InjectMocks
    private MapService mapService; // On injecte le mock dans le service

    @Test
    void testAjouterMap() {
        // GIVEN
        GameMap inputMap = new GameMap();
        inputMap.setNameOfMap("Test Map");

        GameMap savedMap = new GameMap();
        savedMap.setId(1L);
        savedMap.setNameOfMap("Test Map");


        when(mapCrudRepository.save(any(GameMap.class))).thenReturn(savedMap);


        GameMap result = mapService.ajouterMap(inputMap);


        assertNotNull(result);
        assertEquals(1L, result.getId());
        assertEquals("Test Map", result.getNameOfMap());
        verify(mapCrudRepository, times(1)).save(inputMap); // Vérifie que save a été appelé
    }

    @Test
    void testLoadMap_Found() {

        GameMap map = new GameMap();
        map.setId(1L);
        when(mapCrudRepository.findById(1L)).thenReturn(Optional.of(map));


        GameMap result = mapService.loadMap(1L);


        assertNotNull(result);
        assertEquals(1L, result.getId());
    }

    @Test
    void testLoadMap_NotFound() {

        when(mapCrudRepository.findById(99L)).thenReturn(Optional.empty());


        GameMap result = mapService.loadMap(99L);


        assertNull(result);
    }

    @Test
    void testShowAllMaps() {
        // GIVEN
        GameMap map1 = new GameMap();
        map1.setId(1L);
        map1.setNameOfMap("Map 1");

        GameMap map2 = new GameMap();
        map2.setId(2L);
        map2.setNameOfMap("Map 2");

        when(mapCrudRepository.findAll()).thenReturn(Arrays.asList(map1, map2));


        List<GameMapDTO> result = mapService.showAllMaps();


        assertEquals(2, result.size());
        assertEquals("Map 1", result.get(0).getNameOfMap());
        assertEquals(2L, result.get(1).getId());
    }
}