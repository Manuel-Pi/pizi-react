import "./preview.css"

export const parameters = {
	layout: "fullscreen",
	// An accessibility problem fails the test of the story
	// The focus guards of Base UI are hidden and focusable on purpose. axe only accepts them when it sees the open popup, not while it moves
	a11y: { test: 'error', context: { exclude: ['[data-base-ui-focus-guard]'] } },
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
