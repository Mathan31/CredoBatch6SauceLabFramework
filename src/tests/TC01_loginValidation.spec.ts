import { test } from "@playwright/test"
import { LoginPage } from "../pages/loginPage"
import { InventoryPage } from "../pages/inventoryPage"
import { Constants } from "../utils/constants"
import { ExpectUtil } from "../utils/expectUtil"
import { StringConstants } from "../utils/stringConstance"

test.describe("Sauce Lab Login Validation Tests",()=>{
    test("Login with valid cridential and validate user reachs to the inventory page", async({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage(Constants.BASE_URL);
        await loginPage.performLogin(Constants.USERNAME,Constants.PASSWORD);
        const inventoryPage = new InventoryPage(page);
        const result = await inventoryPage.isUserInInventoryPage();
        await ExpectUtil.expectToBeTrue(result);
        await inventoryPage.clickOnBergerMenu();
        await inventoryPage.clickOnLogout();

    }) 

    test("Login with Invalid cridential and validate getting the right error msg", async({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage(Constants.BASE_URL);
        await loginPage.performLogin(Constants.USERNAME,Constants.INVALIDPASSWORD);
        const errorMsg = await loginPage.getErrorMessage();
        await ExpectUtil.assertStringContains(errorMsg,StringConstants.LOGIN_ERROR);

    })

})