import { Animal } from "./animal";
import { Tree } from "./tree";
import { Plain } from "./plain";
import { Terrain } from "./terrain";
import { Water } from "./water";
import { Fish } from "./fish";
import { Bear } from "./bear";
export class Fox extends Animal{
    protected override base_point : number = 5;
    protected override points_near_tree : number = 0;
    protected override points_near_plain : number = 7;
    protected override points_near_water : number = 0;
    protected override points_near_fish : number = 0;
    protected override points_near_fox : number = -2;
    protected override points_near_bear : number = 0;
    protected override radius : number = 1;

    constructor(){
        super();
    }
    override getRuleCalculatePoints() : Map<typeof Animal |typeof Terrain,number>{
            let map = new Map< typeof Animal |typeof Terrain,number>();
            map.set(Tree,this.points_near_tree);
            map.set(Plain,this.points_near_plain);
            map.set(Water,this.points_near_water);
            map.set(Fish,this.points_near_fish);
            map.set(Fox,this.points_near_fox);
            map.set(Bear,this.points_near_bear);
            return map;
        }

    


}
