import { test } from "../core/customFixtures"
import { LoginPage } from "../pages/loginPage"
import { InventoryPage } from "../pages/inventoryPage"
import { Constants } from "../utils/constants"
import { ExpectUtil } from "../utils/expectUtil"
import { StringConstants } from "../utils/stringConstance"

test.describe("Sauce Lab Login Validation Tests",()=>{
    test("Login with valid cridential and validate user reachs to the inventory page", async({loginPage,inventoryPage})=>{
        await loginPage.navigateToLoginPage(Constants.BASE_URL);
        await loginPage.performLogin(Constants.USERNAME,Constants.PASSWORD);
        const result = await inventoryPage.isUserInInventoryPage();
        await ExpectUtil.expectToBeTrue(result);
        await inventoryPage.clickOnLogout();

    }) 

    test("Login with Invalid cridential and validate getting the right error msg", async({loginPage})=>{
        await loginPage.navigateToLoginPage(Constants.BASE_URL);
        await loginPage.performLogin(Constants.USERNAME,Constants.INVALIDPASSWORD);
        const errorMsg = await loginPage.getErrorMessage();
        await ExpectUtil.assertStringContains(errorMsg,StringConstants.LOGIN_ERROR);

    })

})