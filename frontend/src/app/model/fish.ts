import { Animal } from "./animal";
export class Fish extends Animal{
    protected override base_point : number = 8;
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

    override getRuleCalculatePoints() : Map<string,number>{
        let map = new Map<string,number>();
        map.set("base",this.base_point);
        map.set("tree",this.points_near_tree);
        map.set("plain",this.points_near_plain);
        map.set("water",this.points_near_water);
        map.set("fish",this.points_near_fish);
        map.set("fox",this.points_near_fox);
        map.set("bear",this.points_near_bear);
        map.set("radius",this.radius);
        return map;
    }


}
