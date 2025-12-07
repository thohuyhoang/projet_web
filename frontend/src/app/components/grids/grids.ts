import { Component, ElementRef, AfterViewInit, ViewChildren, QueryList } from '@angular/core';
import { GameService } from '../../service/game-service';
import { Animal } from '../../model/animal';
import { Bindings, UndoHistoryBase, CommandBase } from 'interacto';
@Component({
  selector: 'app-grids',
  templateUrl: './grids.html',
  styleUrl: './grids.css'
})
export class Grids implements AfterViewInit{
  grids: string[] = [];
  ScoreAndTurn :number[]=[];
  NumberAnimalsAvailable:Map<typeof Animal, number>=new Map();
  images = [
    'fox.svg',
    'bear.svg',
    'fish.svg'
  ];
  constructor(private gameService: GameService, public bindings: Bindings<UndoHistoryBase>) {}

  ngOnInit() {
    this.grids=this.gameService.loadMap();
    this.ScoreAndTurn=this.gameService.getScoreAndTurn();
    this.NumberAnimalsAvailable=this.gameService.getNumberOfAnimalsAvailable();
  }

  @ViewChildren('bin')
  public bin!: QueryList<ElementRef<HTMLImageElement>>;

  public mementoX!: string;
  public mementoY!: string;
  public mementoCSSPosition!: string;
  public pic!: HTMLImageElement;
  public sourceIndex!: number;

  

  public ngAfterViewInit(): void {

    this.bindings.dndBinder(true)
      .on(window.document.body)
      .toProduce(() => new PlaceAnimalCommand(this)) // Update class name here
      .when(i => i.src.target instanceof HTMLImageElement)
      .first((_, i) => {
        // ... (Same initialization code as before) ...
        this.pic = (i.src.target as HTMLImageElement);
        const filename = this.pic.getAttribute('src'); 
        this.sourceIndex = this.images.findIndex(img => img === filename);
        
        this.mementoX = this.pic.style.left;
        this.mementoY = this.pic.style.top;
        this.mementoCSSPosition = this.pic.style.position;

        this.pic.style.position = 'relative';
        this.pic.style.zIndex = '999';
        this.pic.style.pointerEvents = 'none'; 
      })
      .then((c, i) => { 
        this.pic.style.left = `${i.diffClientX}px`;
        this.pic.style.top = `${i.diffClientY}px`;

        let droppedOnValidTarget = false;
        
        // Loop with index ('j') to find which tile we hit
        this.bin.forEach((tile, j) => {
          const rect = tile.nativeElement.getBoundingClientRect();
          
          if (this.insideRectangle(rect, i.tgt.clientX, i.tgt.clientY)) {
              droppedOnValidTarget = true;
              
              // CRITICAL: Save the index of the map tile we found
              c.targetTileIndex = j;
          }
        });

        if (droppedOnValidTarget) { 
            c.inside = true;
        } else {
            c.inside = false;
            c.targetTileIndex = -1; // Reset if invalid
        }
      })
      // Resets the position of the image if the command is invalid or cancelled
      .ifCannotExecute(() => {
        this.pic!.style.left = this.mementoX;
        this.pic!.style.top = this.mementoY;
        this.pic!.style.position = this.mementoCSSPosition;
      })
      .cancel(() => {
        this.pic.style.left = this.mementoX;
        this.pic!.style.top = this.mementoY;
        this.pic!.style.position = this.mementoCSSPosition;
      })
      .preventDefault()
      .bind();
  }

  private insideRectangle(rec: DOMRect, x: number, y: number): boolean {
    return x >= rec.x && y >= rec.y && x <= (rec.x + rec.width) && y <= (rec.y + rec.height);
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

export class PlaceAnimalCommand extends CommandBase {
  public inside: boolean = false;
  // This will store which map tile (0, 1, 2...) was dropped on
  public targetTileIndex: number = -1; 

  constructor(private component: Grids) {
    super();
  }

  protected execution(): void {
    // Logic: Replace the map tile image with the animal image
    if (this.targetTileIndex !== -1) {
      // Get the filename of the animal we dragged (e.g., 'fox.svg')
      const animalImage = this.component.images[this.component.sourceIndex];
      
      // Update the specific grid slot
      this.component.grids[this.targetTileIndex] = animalImage;
      
      // Optional: If you want to decrease the count of animals in the deck
      // You would update your NumberAnimalsAvailable map here.
    }
  }

  public override canExecute(): boolean {
    // Only execute if we are inside a valid tile
    return this.inside && this.targetTileIndex !== -1;
  }
}
