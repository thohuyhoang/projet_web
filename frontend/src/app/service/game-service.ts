import { Injectable } from '@angular/core';
import { Game } from '../model/game';
import { Animal } from '../model/animal';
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
}
