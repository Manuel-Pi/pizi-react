import "./preview.css"
import "../src/styles/main.less"

export const parameters = {
	layout: "fullscreen",
	// An accessibility problem fails the test of the story
	a11y: { test: 'error' },
	backgrounds: {
		options: {
			dark: { name: 'dark', value: '#111' },
			main: { name: 'main', value: 'peru' },
			grey: { name: 'grey', value: '#444' }
		}
	}
}

export const initialGlobals = {
	backgrounds: { value: 'dark' }
}
