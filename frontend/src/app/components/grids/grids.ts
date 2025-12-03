import { Component } from '@angular/core';
import { GameService } from '../../service/game-service';
import { Animal } from '../../model/animal';
import {  KeyValuePipe } from '@angular/common'; 
@Component({
  selector: 'app-grids',
  imports: [KeyValuePipe],
  templateUrl: './grids.html',
  styleUrl: './grids.css'
})
export class Grids {
  grids: string[] = [];
  ScoreAndTurn :number[]=[];
  NumberAnimalsAvailable:Map<typeof Animal, number>=new Map();
  constructor(private gameService: GameService) {}

  ngOnInit() {
    this.grids=this.gameService.loadMap();
    this.ScoreAndTurn=this.gameService.getScoreAndTurn();
    this.NumberAnimalsAvailable=this.gameService.getNumberOfAnimalsAvailable();
  }
  
}
