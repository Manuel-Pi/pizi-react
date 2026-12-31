import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Button } from '../../Controls/Button/Button'
import { TextInput } from '../../Inputs/TextInput/TextInput'
import { TitleScreen } from './TitleScreen'

const logo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="peru"/></svg>')}`

const meta: Meta<typeof TitleScreen> = {
	title: 'Containers/TitleScreen',
	component: TitleScreen,
	parameters: { layout: 'fullscreen' },
	args: {
		name: 'my-app',
		src: logo,
		children: <form className="mx-auto flex max-w-80 flex-col gap-4 p-4">
			<h1>Log in</h1>
			<TextInput label="Username"/>
			<Button>Log in</Button>
		</form>
	}
}

export default meta
type Story = StoryObj<typeof TitleScreen>

export const Default: Story = {
	play: async ({ canvas, canvasElement }) => {
		const title = canvas.getByText('my-app')
		const middle = () => { const { top, bottom } = title.getBoundingClientRect(); return (top + bottom) / 2 }
		const animations = canvasElement.ownerDocument.getAnimations().filter(({ effect }) => canvasElement.contains((effect as KeyframeEffect).target))
		await expect(animations).toHaveLength(3)
		for(const animation of animations) {
			animation.pause()
			animation.currentTime = 500
		}
		await expect(Math.abs(middle() - innerHeight / 2)).toBeLessThan(2)
		for(const animation of animations) animation.finish()
		await expect(canvas.getByLabelText('Username').getBoundingClientRect().top).toBeGreaterThan(title.getBoundingClientRect().bottom)
	}
}
