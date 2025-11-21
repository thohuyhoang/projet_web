import { Animal } from "./animal";
import { Bear } from "./bear";
import { Fish } from "./fish";
import { Fox } from "./fox";
import { Tile } from "./tile";
export class GameMap {
    private nameOfMap : string;
    private nbAnimalsPlaced : number;
    private nbAnimalsAvailable : Map<string,number>;
    private listTile : Tile[];
    private listFakeTile :string[];
    //private nbPlainAndWaterTitle : number;
    constructor(name : string){
        this.nameOfMap = name;
        this.nbAnimalsPlaced = 0;
        this.nbAnimalsAvailable = new Map()
        this.nbAnimalsAvailable.set("fox",0)
        this.nbAnimalsAvailable.set("bear",1)
        this.nbAnimalsAvailable.set("fish",0)
        //this.nbPlainAndWaterTitle
        const total = 64;
        const treeCount = 8;
        const waterCount = 10;
        this.listTile =[];
        this.listFakeTile = Array(total).fill('plain.svg');

        // Ajout aléatoire des arbres
        for (let i = 0; i < treeCount; i++) {
        let idx = Math.floor(Math.random() * total);
        this.listFakeTile[idx] = 'tree.svg';
        }

        // Ajout aléatoire des cases d’eau
        for (let i = 0; i < waterCount; i++) {
        let idx = Math.floor(Math.random() * total);
        this.listFakeTile[idx] = 'water.svg';
        }
    }

    public getNameOfName() :string {
        return this.nameOfMap;
    }

    public getAnimalsPlaced() :number {
        return this.nbAnimalsPlaced;
    }
    
    public getAnimalsAvailable(): Map<string,number>{
        return this.nbAnimalsAvailable;
    }

    public putAnAnimalInMap(animal: Animal, position: number){
        if (animal instanceof Bear){
            var n =this.nbAnimalsAvailable.get("bear")!;
            this.nbAnimalsAvailable.set("bear",n--);
            this.listTile[position] = animal;
        }
        if (animal instanceof Fox){
            var n =this.nbAnimalsAvailable.get("fox")!;
            this.nbAnimalsAvailable.set("fox",n--);
            this.listTile[position] = animal;
        }
        if (animal instanceof Fish){
            var n =this.nbAnimalsAvailable.get("fish")!;
            this.nbAnimalsAvailable.set("fish",n--);
            this.listTile[position] = animal;
        }
            
    }
    public getListFakeTitle(): string[]{
        return this.listFakeTile;
    }
    
}
