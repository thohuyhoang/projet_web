import { Animal } from "./animal";
import { Bear } from "./bear";
import { Fish } from "./fish";
import { Fox } from "./fox";
export class GameMap {
    private nameOfMap : string;
    private nbAnimalsPlaced : number;
    private nbAnimalsAvailable : Map<typeof Animal,number>;
    private listTile : string[];
    private listFakeTile :string[];
    //private nbPlainAndWaterTitle : number;
    constructor(name : string){
        this.nameOfMap = name;
        this.nbAnimalsPlaced = 0;
        this.nbAnimalsAvailable = new Map()
        this.nbAnimalsAvailable.set(Fox,0)
        this.nbAnimalsAvailable.set(Bear,1)
        this.nbAnimalsAvailable.set(Fish,0)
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
    
    public getAnimalsAvailable(): Map<typeof Animal,number>{
        return this.nbAnimalsAvailable;
    }

    // public putAnAnimalInMap(animal: Animal, position: number){
    //     // if (animal instanceof Bear){
    //     //     var n =this.nbAnimalsAvailable.get(Bear)!;
    //     //     this.nbAnimalsAvailable.set(Bear,n--);
    //     //     this.listTile[position] = animal;
    //     // }
    //     // if (animal instanceof Fox){
    //     //     var n =this.nbAnimalsAvailable.get(Fox)!;
    //     //     this.nbAnimalsAvailable.set(Fox,n--);
    //     //     this.listTile[position] = animal;
    //     // }
    //     // if (animal instanceof Fish){
    //     //     var n =this.nbAnimalsAvailable.get(Fish)!;
    //     //     this.nbAnimalsAvailable.set(Fish,n--);
    //     //     this.listTile[position] = animal;
    //     // }
    //     var n =this.nbAnimalsAvailable.get(animal.constructor as typeof Animal)!;
    //     this.nbAnimalsAvailable.set(animal.constructor as typeof Animal,n--);
    //     this.listTile[position] = animal;
    
    // }
    public getListFakeTitle(): string[]{
        return this.listFakeTile;
    }
    public setListTitle(list:string[]): void{
        this.listTile = list
    }
    
    public setNameOfMap (name:string): void{
        this.nameOfMap=name;
    }
    public getListTile():string[]{
        return this.listTile
    }
}
