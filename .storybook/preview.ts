import "./preview.css"
import "../src/styles/main.less"
import { fas } from '@fortawesome/free-solid-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { library } from '@fortawesome/fontawesome-svg-core'

library.add(fas, fab, far)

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
