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
  ScoreLimite : number=0
  NumberAnimalsAvailable:Map<typeof Animal, number>=new Map();
  images = [
    'fox.svg',
    'bear.svg',
    'fish.svg'
  ];
  constructor(private gameService: GameService, public bindings: Bindings<UndoHistoryBase>) {}

  ngOnInit() {
    this.gameService.loadMap().then(() => {
      this.grids = this.gameService.getMap();
    });
    this.ScoreAndTurn=this.gameService.getScoreAndTurn();
    this.NumberAnimalsAvailable=this.gameService.getNumberOfAnimalsAvailable();
    this.ScoreLimite=this.gameService.calculeScoreLimite(this.ScoreAndTurn[1])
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
      .toProduce(() => new PlaceAnimalCommand(this,this.gameService)) 
      .when(i => i.src.target instanceof HTMLImageElement)
      .first((_, i) => {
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
        
        this.bin.forEach((tile, j) => {
          const rect = tile.nativeElement.getBoundingClientRect();
          
          if (this.insideRectangle(rect, i.tgt.clientX, i.tgt.clientY)) {
              droppedOnValidTarget = true;
              
              c.targetTileIndex = j;
          }
        });

        if (droppedOnValidTarget) { 
            c.inside = true;
        } else {
            c.inside = false;
            c.targetTileIndex = -1; 
        }
      })
      .ifCannotExecute(() => {
        this.pic!.style.left = this.mementoX;
        this.pic!.style.top = this.mementoY;
        this.pic!.style.position = this.mementoCSSPosition;
      })
      .cancel(() => {
        this.pic!.style.left = this.mementoX;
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
  public targetTileIndex: number = -1; 

  constructor(private component: Grids, private gameService: GameService) {
    super();
  }

  protected execution(): void {
    if (this.targetTileIndex !== -1) {
      const animalImage = this.component.images[this.component.sourceIndex];
      
      let numberOfBear  = this.component.NumberAnimalsAvailable.get(Bear) ||  0;
      let numberOfFox  = this.component.NumberAnimalsAvailable.get(Fox) || 0
      let numberOfFish  = this.component.NumberAnimalsAvailable.get(Fish) || 0
      if(animalImage == 'bear.svg'){
        this.component.NumberAnimalsAvailable.set(Bear,numberOfBear-1)
        this.gameService.updateCurrentScoreAndTurn(Bear,this.targetTileIndex,this.component)
      }if(animalImage == 'fox.svg'){
        this.component.NumberAnimalsAvailable.set(Fox,numberOfFox-1)
        this.gameService.updateCurrentScoreAndTurn(Fox,this.targetTileIndex,this.component)
      }if(animalImage == 'fish.svg'){
        this.component.NumberAnimalsAvailable.set(Fish,numberOfFish-1)
        this.gameService.updateCurrentScoreAndTurn(Fish,this.targetTileIndex,this.component)
      }

      this.component.grids[this.targetTileIndex] = animalImage;
      
      //update score, turn and score limit
      this.component.ScoreAndTurn=this.gameService.getScoreAndTurn();
      this.component.ScoreLimite=this.gameService.calculeScoreLimite(this.component.ScoreAndTurn[1])
      
      const pic = this.component.pic;
      
      if (pic) {
          pic.style.left = this.component.mementoX;
          pic.style.top = this.component.mementoY;
          pic.style.position = this.component.mementoCSSPosition;
          
      }
      
    }
  }

  public override canExecute(): boolean {
    if (!this.inside || this.targetTileIndex === -1) {
      return false;
    }

    const animalImage = this.component.images[this.component.sourceIndex];
    let tileImage = this.component.grids[this.targetTileIndex]
    let availableCount = 0;

    if (animalImage === 'bear.svg') {
      if(tileImage!=='plain.svg'&&tileImage!=='tree.svg'){
        return false;
      }
      availableCount = this.component.NumberAnimalsAvailable.get(Bear) || 0;
    } else if (animalImage === 'fox.svg') {
      if(tileImage!=='plain.svg'&&tileImage!=='tree.svg'){
        return false;
      }
      availableCount = this.component.NumberAnimalsAvailable.get(Fox) || 0;
    } else if (animalImage === 'fish.svg') {
      if(tileImage!=='water.svg'){
        return false;
      }
      availableCount = this.component.NumberAnimalsAvailable.get(Fish) || 0;
    }

    return availableCount > 0;
  }
}
