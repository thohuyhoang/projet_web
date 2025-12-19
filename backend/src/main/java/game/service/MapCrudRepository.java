package game.service;

import game.model.GameMap;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MapCrudRepository extends CrudRepository<GameMap,Long> {

}
