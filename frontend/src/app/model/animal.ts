import { Tile } from "./tile";
import { Terrain } from "./terrain";

export abstract class Animal implements Tile {
    protected base_point !: number;
    protected points_near_tree !: number;
    protected points_near_plain !: number;
    protected points_near_water !: number;
    protected points_near_fish !: number;
    protected points_near_fox !: number;
    protected points_near_bear !: number;
    protected radius !: number;
    abstract getRuleCalculatePoints() : Map<typeof Animal |typeof Terrain,number>;
    
    getBasePoint (): number{
        return this.base_point;
    };
    getRadius (): number{
        return this.base_point;
    };
    
}
