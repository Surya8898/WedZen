// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  timeout: 40000,

  expect: {

    timeout: 40000,

  },

  use: {

    browserName: 'chromium',

    javaScriptEnabled: true,

    headless: false,

    screenshot: 'on',
    trace: 'on',
   

  },

  reporter:'html',


   
  
 
});

