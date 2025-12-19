export class ScoreAndTurn {
    private score : number;
    private currentTurn : number;
    constructor(s:number,c:number){
        this.score=s;
        this.currentTurn=c;
    }
    public getScore():number{
        return this.score;
    }
    public getCurrentTurn():number{
        return this.currentTurn;
    }
    public addScore(s:number):void{
        this.score+=s;
    }
    public addCurrentTurn():void{
        this.currentTurn+=1;
    }
    
}
