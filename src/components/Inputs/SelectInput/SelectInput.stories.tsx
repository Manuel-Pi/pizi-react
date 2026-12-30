import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { SelectInput } from './SelectInput'

const meta: Meta<typeof SelectInput> = {
	title: 'Inputs/SelectInput',
	component: SelectInput,
	args: {
		label: 'List of items',
		placeholder: 'Choisir ...',
		options: Array.from({ length: 7 }, (_, index) => ({ label: `item ${index + 1}` }))
	}
}

export default meta
type Story = StoryObj<typeof SelectInput>

export const Default: Story = {}

export const Selected: Story = { args: { defaultValue: 'item 5' } }

export const Multiple: Story = { render: args => <SelectInput {...args} value={undefined} onValueChange={undefined} multiple defaultValue={['item 2', 'item 3', 'item 5']}/> }

export const WithError: Story = { args: { error: 'Choisis un élément' } }

/** Finds "Québec" with "que", and keeps the arrows and Enter */
export const Searchable: Story = {
	args: { searchable: true, searchLabel: 'Chercher', emptyLabel: 'Aucun résultat', options: ['Alberta', 'Manitoba', 'Ontario', 'Québec', 'Saskatchewan', 'Terre-Neuve', 'Yukon'].map(label => ({ label })) },
	play: async ({ canvas, userEvent }) => {
		const select = canvas.getByRole('combobox')
		await userEvent.click(select)
		const search = await screen.findByRole('searchbox', { name: 'Chercher' })
		await waitFor(() => expect(search).toHaveFocus())
		await userEvent.keyboard('zzz')
		await waitFor(() => expect(screen.getByText('Aucun résultat')).toBeVisible())
		await userEvent.clear(search)
		await userEvent.keyboard('que')
		await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
		await userEvent.keyboard('{Enter}')
		await waitFor(() => expect(select).toHaveTextContent('Québec'))
	}
}

export const Disabled: Story = { args: { disabled: true } }
