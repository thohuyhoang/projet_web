package game.config;

import game.model.GameMap;
import game.service.MapCrudRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.ArrayList;
import java.util.List;

@Configuration
public class DataInitializer {
    String[] pattern1 = {
            "plain.svg", "plain.svg", "tree.svg", "water.svg", "tree.svg"
    };
    String[] pattern2 = {
            "plain.svg", "tree.svg", "water.svg", "water.svg", "plain.svg"
    };

    @Bean
    CommandLineRunner init(MapCrudRepository mapCrudRepository) {
        return args -> {
            if (mapCrudRepository.count() == 0) {
                GameMap game1 = new GameMap();

                for (int i = 0; i < 64; i++) {
                    game1.getListTitle().add(pattern1[i % pattern1.length]);
                }
                mapCrudRepository.save(game1);

                game1.setNameOfMap("map"+ game1.getId());
                mapCrudRepository.save(game1);
                GameMap game2 = new GameMap();

                for (int i = 0; i < 64; i++) {
                    game2.getListTitle().add(pattern2[i % pattern2.length]);
                }

                mapCrudRepository.save(game2);
                game2.setNameOfMap("map"+ game2.getId());
                mapCrudRepository.save(game2);


            }
        };
    }
}
