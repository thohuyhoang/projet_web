package game.controller.dto;

public record GameMapDTO(long id,String nameOfMap) {
    public String getNameOfMap(){
        return nameOfMap;
    }
    public long getId() {
        return id;
    }
}
