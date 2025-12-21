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
  grids: string[] = [];
  ScoreAndTurn: number[] = [];
  ScoreLimite: number = 0;
  NumberAnimalsAvailable: Map<typeof Animal, number> = new Map();
  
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
    public bindings: Bindings<UndoHistoryBase>
  ) {}

  ngOnInit() {
    this.gameService.loadMap().then(() => {
      this.grids = this.gameService.getMap();
    });
    this.ScoreAndTurn = this.gameService.getScoreAndTurn();
    this.NumberAnimalsAvailable = this.gameService.getNumberOfAnimalsAvailable();
    this.ScoreLimite = this.gameService.calculeScoreLimite(this.ScoreAndTurn[1]);
  }

  // Call this from your HTML when clicking an animal icon: (click)="selectAnimal(i)"
  public selectAnimal(index: number): void {
    console.log("1. Animal sélectionné (Index):", index);
    this.selectedAnimalIndex = index;
  }

  public ngAfterViewInit(): void {
  // 1. On vérifie si les images sont déjà là (cas rare mais possible)
  if (this.bin.length > 0) {
    this.configureBinder();
  }

  // 2. On s'abonne aux changements : dès que les images apparaissent à l'écran...
  this.bin.changes.subscribe(() => {
    // ... on configure le binder sur ces nouvelles images !
    this.configureBinder();
  });
}

// Nouvelle méthode privée pour nettoyer et configurer
private configureBinder(): void {
  // Optionnel : Nettoyer les anciens binders pour éviter les doublons si la map change
  // this.bindings.clean(); 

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
}

export class PlaceAnimalCommand extends UndoableCommand {
  public targetTileIndex: number = -1;
  
  //Previous
  private previousTile : string = ""
  private previousScoreAndTurn :number[]=[]
  private previousScoreLimit : number = 0 
  private previousInventory : Map<typeof Animal, number> = new Map();

  // Mementos
  private mementoGridValue: string = '';
  private mementoScoreAndTurn: number[] = [];
  private mementoScoreLimit: number = 0;
  private mementoInventory: Map<typeof Animal, number> = new Map();

  constructor(private component: Grids, private gameService: GameService) {
    super();
  }

  protected execution(): void {
    
    if (this.targetTileIndex !== -1) {
      const animalImage = this.component.images[this.component.selectedAnimalIndex];
    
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
    }
  }

  public undo(): void {
    console.log("Undo triggered!");
    if (this.targetTileIndex !== -1) {

      this.previousTile = this.component.grids[this.targetTileIndex]
      this.previousScoreAndTurn = [...this.component.ScoreAndTurn];
      this.previousScoreLimit = this.component.ScoreLimite
      this.previousInventory = new Map(this.component.NumberAnimalsAvailable);

      // Restore Old Logics
      this.component.grids[this.targetTileIndex] = this.mementoGridValue;
      this.component.ScoreAndTurn = this.mementoScoreAndTurn;
      this.component.ScoreLimite = this.mementoScoreLimit;
      this.component.NumberAnimalsAvailable = new Map(this.mementoInventory);
      
    }
  }

  public redo(): void {
      this.mementoGridValue = this.component.grids[this.targetTileIndex]
      this.mementoScoreAndTurn = [...this.component.ScoreAndTurn];
      this.mementoScoreLimit = this.component.ScoreLimite
      this.mementoInventory = new Map(this.component.NumberAnimalsAvailable);

      this.component.grids[this.targetTileIndex] = this.previousTile
      this.component.ScoreAndTurn = [...this.previousScoreAndTurn]
      this.component.ScoreLimite = this.previousScoreLimit;
      this.component.NumberAnimalsAvailable = new Map(this.previousInventory);
  }

  
  public override canExecute(): boolean {
    // (Same validation logic as before)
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