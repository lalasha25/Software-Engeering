import { PhilipsAdapter } from "../adapter/philipAdapter";
import { SamsungAdapter } from "../adapter/samsungAdapter";
import { SonyAdapter } from "../adapter/sonyAdapter";
import { PhilipsLight } from "../model/philip";
import { SamsungAC } from "../model/samsung";
import { SonyTV } from "../model/sony";

//Kumpulan Array
export class SmartHomeFacade {
    private philip: PhilipsAdapter
    private samsung: SamsungAdapter
    private sony: SonyAdapter

    constructor(){
        this.philip = new PhilipsAdapter(new PhilipsLight);
        this.samsung= new SamsungAdapter(new SamsungAC)
        this.sony = new SonyAdapter(new SonyTV)
    }

    public morningMode(): void {
        console.log("===Morning Mode===");
        this.philip.turnOn()
        this.samsung.turnOn()
        this.sony.turnOn()

    }

    public nightMode(): void {
        console.log("===Night Mode===");
        this.philip.turnOff()
        this.samsung.turnOff()
        this.sony.turnOff()


    }
}
