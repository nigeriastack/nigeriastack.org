import { defineConfig } from '@playwright/test';
import { execFileSync } from 'node:child_process';

export default defineConfig({
  metadata: { testedCommit: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() },
  testDir: './tests/workflows',
  timeout: 60000,
  outputDir: './playwright-output/workflows',
  reporter: [['list'], ['json', { outputFile: 'playwright-report/workflows-results.json' }]],
  use: {
    headless: true,
    browserName: 'chromium',
    launchOptions: {
      executablePath: process.env.NS_CHROMIUM_PATH || '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    },
  },
});
