import { Injectable } from '@angular/core';
import { Game } from '../model/game';
import { Animal } from '../model/animal';
import { Bear } from '../model/bear';
import { Fox } from '../model/fox';
import { Fish } from '../model/fish';
import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Terrain } from "../model/terrain";
//import { GameMap } from '../model/game-map';
import { GameMapDTO } from '../model/game-map-dto';
import { Grids } from '../components/grids/grids';
import { Plain } from '../model/plain';
import { Tree } from '../model/tree';
import { Water } from '../model/water';
@Injectable({
  providedIn: 'root'
})
export class GameService {
  private game :Game;
  constructor(private http: HttpClient){
    this.game =new Game("map1");
  }
  public getNamePlayer():string {
    return this.game.getNamePlayer();
  }
  public setNamePlayer(name:string):void{
    this.game.setNamePlayer(name);
  }
  public getMapList(): Promise<GameMapDTO[]> {
  console.log("testgetmaplist")
  return lastValueFrom(
    this.http.get<GameMapDTO[]>('api/game/map/mapList')
  );
}
  public loadMap(nb_map : number): Promise<void> {
    return lastValueFrom(
      this.http.get<GameMapDTO>(`api/game/map/${nb_map}`)
    ).then(data => {
      this.game.getCurrentMap().setNameOfMap(data.nameOfMap);
      this.game.getCurrentMap().setListTitle(data.listTile);
      console.log(data.listTile);
    });
  }
  public loadRandomMap(): void {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';

    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.game.getCurrentMap().setNameOfMap(result);
    this.game.getCurrentMap().setRandomTitle();
    this.http.post<GameMapDTO>('api/game/map', {
    id: 1,
    nameOfMap: this.game.getCurrentMap().getNameOfName(),
    listTile: this.game.getCurrentMap().getListTile(),
  }).subscribe({
    next: res => {
      console.log('Map saved', res);
    },
    error: err => {
      console.error('HTTP error', err);
    }
  });
  }

  public getMap():string[]{
    return this.game.getCurrentMap().getListTile()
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
  public updateCurrentScoreAndTurn(t: typeof Animal, targetTileIndex:number, component : Grids):void{
    let bear = new Bear();
    let fox = new Fox();
    let fish = new Fish();
    let r:number = 0;
    let base_point = 0;
    let points_to_add : Map<typeof Animal | typeof Terrain, number> = new Map()
    if (t==Bear){
      base_point = bear.getBasePoint();
      r = bear.getRadius()
      points_to_add  = bear.getRuleCalculatePoints()
    }else if(t==Fox){
      base_point = fox.getBasePoint();
      r = fox.getRadius()
      points_to_add  = fox.getRuleCalculatePoints()
    }else if(t==Fish){
      base_point = fish.getBasePoint();
      r = fish.getRadius()
      points_to_add  = fish.getRuleCalculatePoints()
    }
    let center_row = Math.floor(targetTileIndex / 8)
    let center_col = targetTileIndex % 8
    let target_row = 0;
    let target_col = 0;
    let position = 0 ;

    for (let row_offset=-r; row_offset<r+1; row_offset++){
      for (let col_offset=-r; col_offset<r+1; col_offset++){
          if (!(row_offset == 0 && col_offset == 0)){
            target_row = center_row+row_offset
            target_col = center_col+col_offset
          }else{
            continue;
          }
          if(0<= target_row && target_row<8 &&0<=target_col&&target_col<8){
            position = target_row*8 +target_col
            if (position !==targetTileIndex&&position>=0&&position<=63){
              if(component.grids[position]=='bear.svg'){
              base_point+=points_to_add.get(Bear) || 0
              console.log("bear "+position) 
              }
              if(component.grids[position]=='fox.svg'){
                base_point+=points_to_add.get(Fox) || 0
                console.log("fox "+position)
              }
              if(component.grids[position]=='fish.svg'){
                base_point+=points_to_add.get(Fish) || 0
                console.log("fish "+position)
              }
              if(component.grids[position]=='plain.svg'){
                base_point+=points_to_add.get(Plain) || 0
                console.log("plain "+position)
              }
              if(component.grids[position]=='tree.svg'){
                base_point+=points_to_add.get(Tree) || 0
                console.log("tree "+position)
              }
              if(component.grids[position]=='water.svg'){
                base_point+=points_to_add.get(Water) || 0
                console.log("water "+position)
              }
            }
          }
            
      }
    }
 
    
    // Update Score (cong them diem xung quanh tu map)
    this.game.updateCurrentScore(base_point);
    // Update turn
    let limitScore = this.calculeScoreLimite(this.game.getCurrentScoreAndTurn()[1]);
    let numberOfBear  = component.NumberAnimalsAvailable.get(Bear) ||  0;
    let numberOfFox  = component.NumberAnimalsAvailable.get(Fox) || 0
    let numberOfFish  = component.NumberAnimalsAvailable.get(Fish) || 0
    while(this.game.getCurrentScoreAndTurn()[0]>=limitScore){
      this.game.updateCurrentTurn();
      limitScore = this.calculeScoreLimite(this.game.getCurrentScoreAndTurn()[1]);
      component.NumberAnimalsAvailable.set(Bear,numberOfBear+1)
      component.NumberAnimalsAvailable.set(Fox,numberOfFox+1)
      component.NumberAnimalsAvailable.set(Fish,numberOfFish+1)
    }
  
    //console.log(this.game.getCurrentScoreAndTurn()[0], " ",this.game.getCurrentScoreAndTurn()[1] )
  }

  public setScoreAndTurn(score: number, turn: number): void {

    this.game.setCurrentScore(score); 
    this.game.setCurrentTurn(turn);
  }

  // public setAnimalsAvailable(inventory: Map<typeof Animal, number>): void {
  
  //   const newInventory = new Map(inventory);
  //   this.game.getCurrentMap().setAnimalsAvailable(newInventory);
  // }
}
