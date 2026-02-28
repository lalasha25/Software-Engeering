import { IDevice } from "../interface/IDevice";
import { PhilipsLight } from "../model/philip";

export class PhilipsAdapter implements IDevice{
    private _light: PhilipsLight;
    constructor(light: PhilipsLight){
        this._light=light
    }

    turnOn(): void {
        this._light.turnOnPhilips();
    }
    turnOff(): void {
       this._light.turnOffPhilips();
    }
    
}