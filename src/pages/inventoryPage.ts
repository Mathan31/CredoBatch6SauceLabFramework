import {Page,Locator} from "@playwright/test"
import { BasePage } from "../core/basePage"
import { UIActions } from "../actions/uiActions"

export class InventoryPage extends BasePage{

    private inventoryTitle: Locator;
    private menuButton: Locator;
    private logout: Locator;
    private uiAction: UIActions;

    constructor(page: Page){
        super(page);
        this.inventoryTitle = page.locator("//div[text()='Swag Labs']");
        this.menuButton = page.locator("#react-burger-menu-btn");
        this.logout = page.locator("//a[text()='Logout']");
        this.uiAction = new UIActions(page);
    }

    async isUserInInventoryPage(){
        return await this.uiAction.isVisible(this.inventoryTitle);
    }

    async clickOnBergerMenu(){
        await this.uiAction.click(this.menuButton);
    }

    async clickOnLogout(){
        await this.uiAction.click(this.logout);
    }
    
}