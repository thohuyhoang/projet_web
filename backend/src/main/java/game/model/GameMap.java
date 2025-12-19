package game.model;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.*;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Setter
@Getter
@NoArgsConstructor
@Entity
public class GameMap {
    @Id
    @GeneratedValue
    private long id;
    private String nameOfMap;
    @ElementCollection
    private List<String> listTitle = new ArrayList<>();; //ignorer l'erreur


}
