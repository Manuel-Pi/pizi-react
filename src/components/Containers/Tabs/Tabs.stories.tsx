import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Tab, Tabs } from './Tabs'

const paragraph = <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut accumsan lorem, nec laoreet leo. Nunc pretium eu metus a placerat. Vivamus et sollicitudin sapien, in gravida dolor.</p>

const meta: Meta<typeof Tabs> = {
	title: 'Containers/Tabs',
	component: Tabs,
	args: {
		defaultValue: 1,
		children: ['First', 'Second', 'Third', 'Fourth'].map(name => <Tab key={name} title={`${name} Tab`} disabled={name === 'Fourth'}><h3>{name} Tab</h3>{paragraph}</Tab>)
	}
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {}

export const Border: Story = { args: { appearance: 'border' } }

export const Simple: Story = { args: { appearance: 'simple' } }

export const Left: Story = { args: { orientation: 'vertical' } }

export const LeftBorder: Story = { args: { orientation: 'vertical', appearance: 'border' } }

export const LeftSimple: Story = { args: { orientation: 'vertical', appearance: 'simple' } }

/** The arrows open the tabs */
export const Keyboard: Story = {
	play: async ({ canvas, userEvent }) => {
		const isOpen = async (name: string) => {
			await waitFor(() => expect(canvas.getByRole('tab', { selected: true })).toHaveFocus())
			await expect(canvas.getByRole('tabpanel', { name })).toBeVisible()
		}
		await userEvent.tab()
		await isOpen('Second Tab')
		await userEvent.keyboard('{ArrowRight}')
		await isOpen('Third Tab')
		await userEvent.keyboard('{Home}')
		await isOpen('First Tab')
	}
}
