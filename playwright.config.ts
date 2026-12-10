import {defineConfig,devices} from '@playwright/test'
export default defineConfig({
  testDir:'./tests', timeout:60000, expect:{timeout:12000},
  ...(process.env.CI ? {retries:1,workers:2} : {}),
  use:{baseURL:'http://127.0.0.1:3123',reducedMotion:'reduce',trace:'retain-on-failure'},
  projects:[
    {name:'chromium',use:{...devices['Desktop Chrome']}},
    {name:'firefox',use:{...devices['Desktop Firefox']}},
    {name:'webkit',use:{...devices['Desktop Safari']}},
  ],
  webServer:{command:'node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3123',url:'http://127.0.0.1:3123',reuseExistingServer:!process.env.CI},
})