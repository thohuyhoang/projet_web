import { GameMap } from "./game-map";
import { ScoreAndTurn } from "./score-and-turn";
export class Game {
    private namePlayer : string
    private currentMap: GameMap
    private currentScoreAndTurn :ScoreAndTurn
    constructor(s:string){
        this.namePlayer ="";
        this.currentMap=new GameMap(s);
        this.currentScoreAndTurn=new ScoreAndTurn(0,1);
    }
    public setNamePlayer(name: string) : void{
        this.namePlayer = name;
    }
    public getNamePlayer() : string{
        return this.namePlayer
    }
    public getCurrentMap(): GameMap{
        return this.currentMap;
    }
    public getCurrentObjectScoreAndTurn() : ScoreAndTurn {
        return this.currentScoreAndTurn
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
    public setCurrentScore(s:number):void{
        this.currentScoreAndTurn.setScore(s)
    }
    public setCurrentTurn(t:number):void{
        this.currentScoreAndTurn.setTurn(t)
    }
}
