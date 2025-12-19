import { Injectable } from '@angular/core';
import { Game } from '../model/game';
import { Animal } from '../model/animal';
import { Bear } from '../model/bear';
import { Fox } from '../model/fox';
import { Fish } from '../model/fish';
@Injectable({
  providedIn: 'root'
})
export class GameService {
  private game :Game;
  constructor(){
    this.game =new Game("map1");
  }
  public loadMap():string[]{
    return this.game.getCurrentMap().getListFakeTitle();
  }
  public getScoreAndTurn():number[]{
    return this.game.getCurrentScoreAndTurn();
  }
  public getNumberOfAnimalsAvailable():Map<typeof Animal,number>{
    return this.game.getCurrentMap().getAnimalsAvailable();
  }

  public calculeScoreLimite(t:number):number{
    let res = 0;
    let i = 0;
    for(i=0;i<t;i++){
      res+= 8*(i+1);
    }
    return res;
  }
  public updateCurrentScoreAndTurn(t: typeof Animal):void{
    let bear = new Bear();
    let fox = new Fox();
    let fish = new Fish();
    let base_point = 0;
    if (t==Bear){
      base_point = bear.getBasePoint();
    }else if(t==Fox){
      base_point = fox.getBasePoint();
    }else if(t==Fish){
      base_point = fish.getBasePoint();
    }
    // Update Score (cong them diem xung quanh tu map)
    this.game.updateCurrentScore(base_point);
    // Update turn
    let limitScore = this.calculeScoreLimite(this.game.getCurrentScoreAndTurn()[1]);
    
    while(this.game.getCurrentScoreAndTurn()[0]>=limitScore){
      this.game.updateCurrentTurn();
      limitScore = this.calculeScoreLimite(this.game.getCurrentScoreAndTurn()[1]);
    }
    //console.log(this.game.getCurrentScoreAndTurn()[0], " ",this.game.getCurrentScoreAndTurn()[1] )
  }
}
