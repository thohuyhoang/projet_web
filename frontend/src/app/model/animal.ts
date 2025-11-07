import { Tile } from "./tile";

export abstract class Animal implements Tile {
    protected base_point !: number;
    protected points_near_tree !: number;
    protected points_near_plain !: number;
    protected points_near_water !: number;
    protected points_near_fish !: number;
    protected points_near_fox !: number;
    protected points_near_bear !: number;
    protected radius !: number;
    abstract getRuleCalculatePoints() : Map<string,number>;
    
}
