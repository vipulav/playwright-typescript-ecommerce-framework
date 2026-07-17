import{test} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';



test('first TEst',async({page})=>
{
    const login = new LoginPage(page);
    await login.navigateTo('/client/');
    await login.loginstart();
    await page.pause();
})