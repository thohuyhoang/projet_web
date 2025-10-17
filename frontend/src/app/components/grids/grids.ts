import { Component } from '@angular/core';

@Component({
  selector: 'app-grids',
  imports: [],
  templateUrl: './grids.html',
  styleUrl: './grids.css'
})
export class Grids {
  grids: string[] = [];

  ngOnInit() {
    const total = 64;
    const treeCount = 8;
    const waterCount = 10;

    this.grids = Array(total).fill('plain.svg');

    // Ajout aléatoire des arbres
    for (let i = 0; i < treeCount; i++) {
      let idx = Math.floor(Math.random() * total);
      this.grids[idx] = 'tree.svg';
    }

    // Ajout aléatoire des cases d’eau
    for (let i = 0; i < waterCount; i++) {
      let idx = Math.floor(Math.random() * total);
      this.grids[idx] = 'water.svg';
    }
  }
}
