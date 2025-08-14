const { test, expect, chromium, request } = require('@playwright/test');
const { createUser, loginViaAPI } = require('../../helpers/api.helper.js');

test.describe('API and UI integration test', () => {
  let apiContext;
  let browser;
  const STORAGE_PATH = './fixtures/storageState.json';
  const TEST_USER = { name: 'QAUser', job: 'Tester' };
  const AUTH_EMAIL = 'eve.holt@reqres.in';

  test.beforeAll(async () => {
    //  Setup API și Browser în paralel pentru viteză
    [apiContext, browser] = await Promise.all([
      request.newContext(),
      chromium.launch()
    ]);

    const token = await loginViaAPI(apiContext);
    console.log('🔑 Token obținut:', token);

    //  Creez context direct cu storage setup
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto('https://reqres.in');
    await setupAuthStorage(page, token);
    await page.close();

    //  Salvez storage state
    await context.storageState({ path: STORAGE_PATH });
    await context.close();
    console.log('💾 Storage state salvat în', STORAGE_PATH);
  });

  // Helper function pentru setup localStorage
  async function setupAuthStorage(page, token) {
    await page.evaluate(({ token, email }) => {
      localStorage.setItem('authToken', token);
      localStorage.setItem('userEmail', email);
      localStorage.setItem('loginTime', new Date().toISOString());
    }, { token, email: AUTH_EMAIL });
  }

  //  Helper function pentru context cu storage
  async function createContextWithStorage() {
    return await browser.newContext({ storageState: STORAGE_PATH });
  }

  test('Create a user via API and check in UI', async () => {
    //  Folosesc helper pentru context
    const context = await createContextWithStorage();
    const page = await context.newPage();
    
    try {
      await page.goto('https://reqres.in');

      //  Creez user cu date din constante
      const user = await createUser(apiContext, TEST_USER.name, TEST_USER.job);
      
      //  Validare îmbunătățită
      expect(user).toBeTruthy();
      expect(user).toHaveProperty('name', TEST_USER.name);
      expect(user).toHaveProperty('job', TEST_USER.job);
      expect(user).toHaveProperty('id');

      //  HTML template mai clean
      await page.setContent(`
        <html>
          <body>
            <h1>✅ User Created Successfully</h1>
            <div data-testid="user-info">
              <p data-testid="user-name">Name: ${user.name}</p>
              <p data-testid="user-job">Job: ${user.job}</p>
              <p data-testid="user-id">ID: ${user.id}</p>
            </div>
          </body>
        </html>
      `);

      // Verificări cu test-id-uri mai precise
      await expect(page.getByTestId('user-name')).toContainText(user.name);
      await expect(page.getByTestId('user-job')).toContainText(user.job);
      await expect(page.getByTestId('user-id')).toContainText(user.id);
      
    } finally {
      await context.close();
    }
  });

  test('Verify storage state is working', async () => {
    // Reutilizez helper function pentru validare storage
    const context = await createContextWithStorage();
    const page = await context.newPage();
    
    try {
      await page.goto('https://reqres.in');

      const authData = await page.evaluate(() => ({
        authToken: localStorage.getItem('authToken'),
        userEmail: localStorage.getItem('userEmail'),
        loginTime: localStorage.getItem('loginTime')
      }));

      console.log('🔍 Date din localStorage:', authData);
      
     
      expect(authData.authToken).toBeTruthy();
      expect(authData.userEmail).toBe(AUTH_EMAIL);
      expect(authData.loginTime).toBeTruthy();
      expect(new Date(authData.loginTime)).toBeInstanceOf(Date);
      
    } finally {
      await context.close();
    }
  });

  test.afterAll(async () => {
    await apiContext.dispose();
    await browser.close();
  });
});
