import { Injectable } from '@angular/core';
import { Game } from '../model/game';
@Injectable({
  providedIn: 'root'
})
export class GameService {
  private g :Game;
  constructor(){
    this.g =new Game("map1");
  }
  public loadMap():string[]{
    return this.g.getCurrentMap().getListFakeTitle();
  }
  public getScoreAndTurn():number[]{
    return this.g.getCurrentScoreAndTurn();
  }
}
