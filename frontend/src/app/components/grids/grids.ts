import { Component } from '@angular/core';
import { GameService } from '../../service/game-service';
@Component({
  selector: 'app-grids',
  imports: [],
  templateUrl: './grids.html',
  styleUrl: './grids.css'
})
export class Grids {
  grids: string[] = [];
  ScoreAndTurn :number[]=[];
  constructor(private gameService: GameService) {}

  ngOnInit() {
    this.grids=this.gameService.loadMap();
    this.ScoreAndTurn=this.gameService.getScoreAndTurn();
  }
  
}
