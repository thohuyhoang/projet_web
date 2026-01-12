package game.controller;

import game.controller.dto.GameMapDTO;
import game.model.GameMap;
import game.service.MapService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("api/game")
@CrossOrigin
public class GameController {
    @Autowired
    private MapService mapService;

    @PostMapping(path="map",consumes = MediaType.APPLICATION_JSON_VALUE)
    public GameMap addMap(@RequestBody GameMap gameMap){
        return mapService.ajouterMap(gameMap);
    }

    @GetMapping(path="map/{id}",produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<GameMap> getMap(@PathVariable("id") long id){
        GameMap t=mapService.loadMap(id);
        if (t == null) {
            return ResponseEntity.badRequest().build(); // 400 si introuvable
        }

        return ResponseEntity.ok(t); // 200 + get Todo si trouvé
    }

    @GetMapping(path="map/mapList",produces = MediaType.APPLICATION_JSON_VALUE)
    public List<GameMapDTO> getMapList(){
        return mapService.showAllMaps();
    }
}
