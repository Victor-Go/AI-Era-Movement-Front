import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://localhost:4173' },
  // Serves the static export (run `npm run build` first).
  webServer: { command: 'npx serve out -l 4173 --no-clipboard', url: 'http://localhost:4173/en/', reuseExistingServer: true },
});
