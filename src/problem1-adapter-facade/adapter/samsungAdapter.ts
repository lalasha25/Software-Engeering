import { IDevice } from "../interface/IDevice";
import { SamsungAC } from "../model/samsung";

export class SamsungAdapter implements IDevice{
    private _ac: SamsungAC ;
    constructor(ac: SamsungAC){
        this._ac=ac;
    }

    turnOn(): void {
        this._ac.startSamsungAC(24);
    }
    turnOff(): void {
       this._ac.stopSamsungAC();
    }
    
}