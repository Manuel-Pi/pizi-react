import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

// Each story is a test in a real browser. `bun test` is for the rendering on the server
export default defineConfig({
	plugins: [storybookTest()],
	test: {
		browser: {
			enabled: true,
			headless: true,
			// The Chrome of the computer: nothing to download
			provider: playwright({ launchOptions: { channel: 'chrome' } }),
			instances: [{ browser: 'chromium' }]
		}
	}
})
