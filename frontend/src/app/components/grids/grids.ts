import { Router } from '@angular/router';
import { Component, ElementRef, AfterViewInit, ViewChildren, QueryList } from '@angular/core';
import { GameService } from '../../service/game-service';
import { Animal } from '../../model/animal';
import { Fox } from '../../model/fox';
import { Bear } from '../../model/bear';
import { Fish } from '../../model/fish';

import { Bindings, UndoHistoryBase,  UndoableCommand } from 'interacto';
@Component({
  selector: 'app-grids',
  templateUrl: './grids.html',
  styleUrl: './grids.css'
})
export class Grids implements AfterViewInit {
  public isGameOver: boolean = false;
  nameMap:string =""
  namePlayer: string = "";
  grids: string[] = [];
  ScoreAndTurn: number[] = [];
  ScoreLimite: number = 0;
  NumberAnimalsAvailable: Map<typeof Animal, number> = new Map();
  finalScore : number = 0
  
  // Track which animal is currently selected by the user
  public selectedAnimalIndex: number = -1;

  images = [
    'fox.svg',
    'bear.svg',
    'fish.svg'
  ];

  @ViewChildren('bin')
  public bin!: QueryList<ElementRef<HTMLImageElement>>;

  constructor(
    public gameService: GameService, 
    public bindings: Bindings<UndoHistoryBase>,
    private router: Router
  ) {}

  ngOnInit() {
    if (this.gameService.getNamePlayer()===""){
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let result = '';

      for (let i = 0; i < 10; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      this.namePlayer=result
    }else{
      this.namePlayer = this.gameService.getNamePlayer(); 
    }
    this.nameMap = this.gameService.getNameOfMap()
    this.grids = this.gameService.getMap();
    this.ScoreAndTurn = this.gameService.getScoreAndTurn();
    this.NumberAnimalsAvailable = this.gameService.getNumberOfAnimalsAvailable();
    this.ScoreLimite = this.gameService.calculeScoreLimite(this.ScoreAndTurn[1]);
  }

 
  public selectAnimal(index: number): void {

    this.selectedAnimalIndex = index;
  }

  public ngAfterViewInit(): void {
  
  if (this.bin.length > 0) {
    this.configureBinder();
  }

 
  this.bin.changes.subscribe(() => {
  
    this.configureBinder();
  });
}


private configureBinder(): void {
  

  console.log("Configuration du binder sur " + this.bin.length + " tuiles.");

  this.bindings.clickBinder()
    .on(this.bin.map(e => e.nativeElement))
    .toProduce(() => new PlaceAnimalCommand(this, this.gameService))
    .when(() => this.selectedAnimalIndex !== -1)
    .first((c, i) => {
    // 1. Get coordinates from the interaction
    // (Try clientX first, fallback to x if needed)
    const x = (i as any).clientX || (i as any).x;
    const y = (i as any).clientY || (i as any).y;

    // 2. Ask the browser: "What did I just click?"
    const elementAtPoint = document.elementFromPoint(x, y) as HTMLElement;
    

    // 3. Find which tile matches this element
    const index = this.bin.toArray().findIndex(el => 
        // Check if it IS the tile OR if the tile contains what we clicked
        el.nativeElement === elementAtPoint || el.nativeElement.contains(elementAtPoint)
    );
    
    console.log("Final Index:", index);
    c.targetTileIndex = index;
    })  
    .bind();
}

  public getAnimalQuantity(imageName: string): number {
    const nameToFind = imageName.replace('.svg', '').toLowerCase();
    for (const [key, value] of this.NumberAnimalsAvailable) {
      if (key.name.toLowerCase().includes(nameToFind)) {
        return value;
      }
    }
    return 0;
  }
  //end game mecanism
  private triggerGameOver(): void {
    this.isGameOver = true;
    this.selectedAnimalIndex = -1; // Deselect any animal
    this.finalScore = this.ScoreAndTurn[0]
    this.gameService.reset();
    this.grids = this.gameService.getMap();
    this.ScoreAndTurn = this.gameService.getScoreAndTurn();
    this.NumberAnimalsAvailable = this.gameService.getNumberOfAnimalsAvailable();
    this.ScoreLimite = this.gameService.calculeScoreLimite(this.ScoreAndTurn[1]);
    this.NumberAnimalsAvailable.set(Fox,0)
    this.NumberAnimalsAvailable.set(Bear,1)
    this.NumberAnimalsAvailable.set(Fish,0)
    console.log("GAME OVER. Final Score:", this.ScoreAndTurn[0]); 
  }
  public manualEndGame(): void {
    if (!this.isGameOver) {
      console.log("Player decided to end the game.");
      this.triggerGameOver();
    }
  }
  public checkEndGameConditions(): void {
    let totalAnimalsLeft = 0;
    for (let count of this.NumberAnimalsAvailable.values()) {
      totalAnimalsLeft += count;
    }
    const hasFreeTile = this.grids.some(tile => 
      tile.includes('plain.svg') || tile.includes('tree.svg') || tile.includes('water.svg')
    );

    if (totalAnimalsLeft === 0 || !hasFreeTile) {
      this.triggerGameOver();
    } else {
      this.isGameOver = false;
    }
  }

  async goBackToMenu() {
    await this.router.navigate(['/menu']);
  }

}

export class PlaceAnimalCommand extends UndoableCommand {
  public targetTileIndex: number = -1;

  //
  private readonly frozenAnimalIndex: number = -1;
  

  // Mementos
  private mementoGridValue: string = '';
  private mementoScoreAndTurn: number[] = [];
  private mementoScoreLimit: number = 0;
  private mementoInventory: Map<typeof Animal, number> = new Map();

  constructor(private component: Grids, private gameService: GameService) {
    super();
    this.frozenAnimalIndex = this.component.selectedAnimalIndex;
  }

  protected execution(): void {
    
    if (this.targetTileIndex !== -1) {
      const animalImage = this.component.images[this.frozenAnimalIndex];
    
      //update memento
      this.mementoInventory = new Map(this.component.NumberAnimalsAvailable);
      this.mementoGridValue = this.component.grids[this.targetTileIndex];
      this.mementoScoreAndTurn = [...this.component.ScoreAndTurn];
      this.mementoScoreLimit = this.component.ScoreLimite;
      
      //Modify the Inventory
      let numberOfBear = this.component.NumberAnimalsAvailable.get(Bear) || 0;
      let numberOfFox = this.component.NumberAnimalsAvailable.get(Fox) || 0;
      let numberOfFish = this.component.NumberAnimalsAvailable.get(Fish) || 0;

      if (animalImage === 'bear.svg') {
        this.component.NumberAnimalsAvailable.set(Bear, numberOfBear - 1);
        this.gameService.updateCurrentScoreAndTurn(Bear, this.targetTileIndex, this.component);
      } else if (animalImage === 'fox.svg') {
        this.component.NumberAnimalsAvailable.set(Fox, numberOfFox - 1);
        this.gameService.updateCurrentScoreAndTurn(Fox, this.targetTileIndex, this.component);
      } else if (animalImage === 'fish.svg') {
        this.component.NumberAnimalsAvailable.set(Fish, numberOfFish - 1);
        this.gameService.updateCurrentScoreAndTurn(Fish, this.targetTileIndex, this.component);
      }

      //Update Grid Score and ScoreLimit
      this.component.grids[this.targetTileIndex] = animalImage;
      this.component.ScoreAndTurn = this.gameService.getScoreAndTurn();
      this.component.ScoreLimite = this.gameService.calculeScoreLimite(this.component.ScoreAndTurn[1]);

      
    // After placing the animal, check if the game should end
    this.component.checkEndGameConditions();
    
    }
  }

  public undo(): void {
    if (this.component.isGameOver){
      return;
    }
    console.log("Undo triggered!");
    if (this.targetTileIndex !== -1) {

      

      // Restore Old Logics
      this.component.grids[this.targetTileIndex] = this.mementoGridValue;
      this.component.ScoreAndTurn = this.mementoScoreAndTurn;
      this.component.ScoreLimite = this.mementoScoreLimit;
      this.component.NumberAnimalsAvailable = new Map(this.mementoInventory);
      
      // Restore Service Logic
      this.gameService.setScoreAndTurn(this.mementoScoreAndTurn[0], this.mementoScoreAndTurn[1]);
  
    }
  }

  public redo(): void {
    if (this.component.isGameOver){
      return;
    }
    this.execution();
  }

  
  public override canExecute(): boolean {
    //Is the game already over?
    if (this.component.isGameOver) {
      return false;
    }
    if (this.targetTileIndex === -1 || this.component.selectedAnimalIndex === -1) {
      return false;
    }
    const animalImage = this.component.images[this.component.selectedAnimalIndex];
    const tileImage = this.component.grids[this.targetTileIndex];
    let availableCount = 0;

    if (animalImage === 'bear.svg') {
      if (tileImage !== 'plain.svg' && tileImage !== 'tree.svg') return false;
      availableCount = this.component.NumberAnimalsAvailable.get(Bear) || 0;
    } else if (animalImage === 'fox.svg') {
      if (tileImage !== 'plain.svg' && tileImage !== 'tree.svg') return false;
      availableCount = this.component.NumberAnimalsAvailable.get(Fox) || 0;
    } else if (animalImage === 'fish.svg') {
      if (tileImage !== 'water.svg') return false;
      availableCount = this.component.NumberAnimalsAvailable.get(Fish) || 0;
    }

    // Check if target tile is occupied
    if (tileImage === 'bear.svg' || tileImage === 'fox.svg' || tileImage === 'fish.svg') {
      return false;
    }

    return availableCount > 0;
  }
}