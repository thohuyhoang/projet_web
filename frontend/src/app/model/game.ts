import { GameMap } from "./game-map";
import { ScoreAndTurn } from "./score-and-turn";
export class Game {
    private currentMap: GameMap
    private currentScoreAndTurn :ScoreAndTurn
    constructor(s:string){
        this.currentMap=new GameMap(s);
        this.currentScoreAndTurn=new ScoreAndTurn(0,1);
    }
    public getCurrentMap(): GameMap{
        return this.currentMap;
    }
    public getCurrentScoreAndTurn(): number[]{
        return [this.currentScoreAndTurn.getScore(),this.currentScoreAndTurn.getCurrentTurn()];
    }
    public updateCurrentScore(s:number):void{
        this.currentScoreAndTurn.addScore(s)
    }
    public updateCurrentTurn():void{
        this.currentScoreAndTurn.addCurrentTurn();
    }
}
