import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberInput } from './NumberInput'

const meta: Meta<typeof NumberInput> = {
	title: 'Inputs/NumberInput',
	component: NumberInput,
	args: { label: 'Label du number input', defaultValue: 1 }
}

export default meta
type Story = StoryObj<typeof NumberInput>

export const Default: Story = {}

export const MinMaxStep: Story = { args: { min: 0, max: 1, step: 0.25 } }

export const Currency: Story = { args: { defaultValue: 1250, step: 50, locale: 'fr-CA', format: { style: 'currency', currency: 'CAD' } } }

export const Disabled: Story = { args: { disabled: true } }
