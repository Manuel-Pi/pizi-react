import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { RadioInput } from './RadioInput'

const meta: Meta<typeof RadioInput> = {
	title: 'Inputs/RadioInput',
	component: RadioInput,
	args: {
		label: 'Taille',
		defaultValue: 'm',
		options: [{ label: 'Petit', value: 's' }, { label: 'Moyen', value: 'm' }, { label: 'Grand', value: 'l' }]
	}
}

export default meta
type Story = StoryObj<typeof RadioInput>

export const Default: Story = {}

export const Horizontal: Story = { args: { orientation: 'horizontal' } }

export const WithError: Story = { args: { error: 'Cette taille est épuisée' } }

export const Disabled: Story = { args: { disabled: true } }

/** The arrows and a click on the text change the value */
export const Keyboard: Story = {
	args: { onValueChange: fn() },
	play: async ({ args, canvas, userEvent }) => {
		await expect(canvas.getByRole('radiogroup')).toHaveAccessibleName('Taille')
		await userEvent.tab()
		await expect(canvas.getByRole('radio', { name: 'Moyen' })).toHaveFocus()
		await userEvent.keyboard('{ArrowDown}')
		await expect(canvas.getByRole('radio', { name: 'Grand' })).toBeChecked()
		await userEvent.click(canvas.getByText('Petit'))
		await expect(canvas.getByRole('radio', { name: 'Petit' })).toBeChecked()
		await expect(args.onValueChange).toHaveBeenCalledTimes(2)
	}
}
