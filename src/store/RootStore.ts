import { AdsStore } from './AdvertisementStore';
import { UserStore } from './UserStore';
import { ThemeStore } from './ThemeStore';

export class RootStore {
    adsStore: AdsStore;
    userStore: UserStore;
    themeStore: ThemeStore;
    constructor() {
        this.adsStore = new AdsStore(this);
        this.userStore = new UserStore(this);
        this.themeStore = new ThemeStore();
    }
}

const rootStore = new RootStore();
export default rootStore; 
