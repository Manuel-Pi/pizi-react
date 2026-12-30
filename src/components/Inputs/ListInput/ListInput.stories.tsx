import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, waitFor } from 'storybook/test'
import { ListInput } from './ListInput'

const meta: Meta<typeof ListInput> = {
	title: 'Inputs/ListInput',
	component: ListInput,
	args: {
		label: 'Label for list input',
		options: ['uno', 'dos', 'tres', 'quatro', 'cinco', 'seis', 'a value that is too long to be shown'].map(label => ({ label })),
		defaultValue: 'tres'
	}
}

export default meta
type Story = StoryObj<typeof ListInput>

export const Horizontal: Story = {}

export const Vertical: Story = { args: { orientation: 'vertical' } }

export const WithError: Story = { args: { error: 'Choisis une autre valeur' } }

export const Disabled: Story = { args: { disabled: true } }

/** The arrows change the value, and so do the buttons, which stop at the ends */
export const Keyboard: Story = {
	args: { defaultValue: 'dos', onValueChange: fn() },
	play: async ({ args, canvas, userEvent }) => {
		const isChosen = async (name: string) => {
			await waitFor(() => expect(canvas.getByRole('radio', { checked: true })).toHaveAccessibleName(name))
			await expect(args.onValueChange).toHaveBeenLastCalledWith(name)
		}
		await userEvent.tab()
		await userEvent.keyboard('{ArrowRight}')
		await isChosen('tres')
		await userEvent.keyboard('{ArrowUp}')
		await isChosen('dos')
		await userEvent.click(canvas.getByRole('button', { name: 'Previous' }))
		await isChosen('uno')
		await expect(canvas.getByRole('button', { name: 'Previous' })).toHaveAttribute('aria-disabled', 'true')
		await expect(args.onValueChange).toHaveBeenCalledTimes(3)
	}
}
