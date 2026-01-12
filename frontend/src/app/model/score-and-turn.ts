export class ScoreAndTurn {
    private score : number;
    private currentTurn : number;
    constructor(s:number,c:number){
        this.score=s;
        this.currentTurn=c;
    }
    public reset() :void{
        this.score = 0;
        this.currentTurn = 1;
    } 
    public getScore():number{
        return this.score;
    }
    public getCurrentTurn():number{
        return this.currentTurn;
    }
    public setScore(s:number):void{
        this.score = s
    } 
    public setTurn(t:number):void{
        this.currentTurn = t
    }
    public addScore(s:number):void{
        this.score+=s;
    }
    public addCurrentTurn():void{
        this.currentTurn+=1;
    }
    
}
