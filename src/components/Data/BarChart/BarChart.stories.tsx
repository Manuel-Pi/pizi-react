import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent } from 'storybook/test'
import { BarChart } from './BarChart'

const meta: Meta<typeof BarChart> = {
	title: 'Data/BarChart',
	component: BarChart,
	args: {
		label: 'New users, last 30 days',
		data: Array.from({ length: 30 }, (_, index) => ({ label: `Dec ${index + 1}`, value: (index * 7) % 12 }))
	}
}

export default meta
type Story = StoryObj<typeof BarChart>

export const Default: Story = {}

export const FewBars: Story = { args: { data: [{ label: 'General', value: 42 }, { label: 'Games', value: 17 }, { label: 'Music', value: 0 }], color: 'blue' } }

export const Empty: Story = { args: { data: [] } }

/** The mouse and the keyboard choose a bar */
export const Choose: Story = {
	play: async ({ canvas, canvasElement, userEvent }) => {
		const slider = canvas.getByRole('slider', { name: 'New users, last 30 days' })
		await expect(slider).toHaveAttribute('aria-valuetext', 'Dec 30 : 11')
		await userEvent.hover(canvasElement.querySelectorAll('[style]')[1].parentElement as HTMLElement)
		await expect(slider).toHaveAttribute('aria-valuetext', 'Dec 2 : 7')
		await userEvent.tab()
		await expect(slider).toHaveFocus()
		// userEvent does not know the arrows of a slider
		await fireEvent.change(slider, { target: { value: 2 } })
		await expect(slider).toHaveAttribute('aria-valuetext', 'Dec 3 : 2')
	}
}
