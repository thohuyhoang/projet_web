import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { GameService } from '../../service/game-service';
import { GameMapDTO } from '../../model/game-map-dto';




@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  maps: GameMapDTO[] = [];
  constructor(
    public gameService: GameService,
    private router: Router
  ) {}
  async ngOnInit() {
    this.maps = await this.gameService.getMapList();
  }

  async startGame(name: string, nb_map :number) {
    await this.gameService.setNamePlayer(name);
    await this.gameService.loadMap(nb_map);
    await this.router.navigate(['/grids']);
  }


  async startRandomGame(name: string) {
    await this.gameService.setNamePlayer(name);
    await this.gameService.loadRandomMap();
    await this.router.navigate(['/grids']);
  }

}

