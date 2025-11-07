import { GameMap } from "./game-map";
export class Game {
    private currentMap: GameMap
    constructor(s:string){
        this.currentMap=new GameMap(s);
    }
    public getCurrentMap(): GameMap{
        return this.currentMap;
    }
    
}
