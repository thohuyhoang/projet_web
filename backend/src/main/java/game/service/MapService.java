package game.service;

import game.controller.dto.GameMapDTO;
import game.model.GameMap;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Data
@Service
public class MapService {
    @Autowired
    private MapCrudRepository mapCrudRepository;

    public GameMap ajouterMap(final GameMap gameMap) {
        gameMap.setId(0);
        //khi ma repository.save(todo); thi no se tu dong set id cho todo
        return mapCrudRepository.save(gameMap);
        // ko dc de la return todo do :
        // Actuellement ton addTodo() retourne l’objet passé en paramètre (qui garde id=0), au lieu de celui que le repository retourne avec le bon id.

    }
    public GameMap loadMap(final long id){
        Optional<GameMap> t= mapCrudRepository.findById(id);
        if (t.isPresent()) {
            GameMap t1 = t.get();
            return t1;
        }
        return null;

    }

    public List<GameMapDTO> showAllMaps() {
        Iterable<GameMap> maps = mapCrudRepository.findAll();
        List<GameMapDTO> result = new ArrayList<>();

        for (GameMap gameMap : maps) {
            result.add(new GameMapDTO(
                    gameMap.getId(),
                    gameMap.getNameOfMap()
            ));
        }

        return result;
    }

}
