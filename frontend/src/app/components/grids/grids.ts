import { Component, ElementRef, AfterViewInit, ViewChildren, QueryList } from '@angular/core';
import { GameService } from '../../service/game-service';
import { Animal } from '../../model/animal';
import { Bindings, UndoHistoryBase, CommandBase } from 'interacto';
import { Bear } from '../../model/bear';
import { Fish } from '../../model/fish';
import { Fox } from '../../model/fox';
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
        this.pic.style.pointerEvents = 'auto'; 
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
      
      // Optional: If you want to decrease the count of animals in the deck
      // You would update your NumberAnimalsAvailable map here.
      let numberOfBear  = this.component.NumberAnimalsAvailable.get(Bear) ||  0;
      let numberOfFox  = this.component.NumberAnimalsAvailable.get(Fox) || 0
      let numberOfFish  = this.component.NumberAnimalsAvailable.get(Fish) || 0
      if(animalImage == 'bear.svg'){
        this.component.NumberAnimalsAvailable.set(Bear,numberOfBear-1)
      }if(animalImage == 'fox.svg'){
        this.component.NumberAnimalsAvailable.set(Fox,numberOfFox-1)
      }if(animalImage == 'fish.svg'){
        this.component.NumberAnimalsAvailable.set(Fish,numberOfFish-1)
      }

      // Update the specific grid slot
      this.component.grids[this.targetTileIndex] = animalImage;
      const pic = this.component.pic;
      
      if (pic) {
          pic.style.left = this.component.mementoX;
          pic.style.top = this.component.mementoY;
          pic.style.position = this.component.mementoCSSPosition;
          
      }
      
    }
  }

  public override canExecute(): boolean {
    // 1. First, checks if the drop location is valid (basic rule)
    if (!this.inside || this.targetTileIndex === -1) {
      return false;
    }

    // 2. Identify which animal is currently being dragged
    const animalImage = this.component.images[this.component.sourceIndex];
    let tileImage = this.component.grids[this.targetTileIndex]
    let availableCount = 0;

    // 3. Retrieve the specific count based on the image filename
    // We use the same keys (Bear, Fox, Fish) as in your execution method
    if (animalImage === 'bear.svg') {
      if(tileImage!=='plain.svg'){
        return false;
      }
      availableCount = this.component.NumberAnimalsAvailable.get(Bear) || 0;
    } else if (animalImage === 'fox.svg') {
      if(tileImage!=='plain.svg'){
        return false;
      }
      availableCount = this.component.NumberAnimalsAvailable.get(Fox) || 0;
    } else if (animalImage === 'fish.svg') {
      if(tileImage!=='water.svg'){
        return false;
      }
      availableCount = this.component.NumberAnimalsAvailable.get(Fish) || 0;
    }

    // 4. The command can only execute if we have stock (> 0)
    return availableCount > 0;
  }
}
