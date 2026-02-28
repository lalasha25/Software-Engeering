import { IDevice } from "../interface/IDevice";
import { SonyTV } from "../model/sony";

export class SonyAdapter implements IDevice{
    private _TV: SonyTV;
    constructor(tv: SonyTV){
        this._TV=tv;
    }

    turnOn(): void {
        this._TV.powerOnSony(1);
    }
    turnOff(): void {
       this._TV.powerOffSony();
    }
    
}