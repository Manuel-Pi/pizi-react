import type { Meta, StoryObj } from '@storybook/react-vite'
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

export const Disabled: Story = { args: { disabled: true } }
