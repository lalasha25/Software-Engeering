import { SmartHomeFacade } from "./facade/smarthomefacade";

const home = new SmartHomeFacade; //-> fix this

home.morningMode();
home.nightMode();

//Fix the adapter first, then the facade.
