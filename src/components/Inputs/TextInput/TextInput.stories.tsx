import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInput } from './TextInput'

const meta: Meta<typeof TextInput> = {
	title: 'Inputs/TextInput',
	component: TextInput,
	args: { label: 'Label du text input', placeholder: 'type value here ...' }
}

export default meta
type Story = StoryObj<typeof TextInput>

export const Default: Story = {}

export const Password: Story = { args: { type: 'password' } }

export const Required: Story = { args: { type: 'email', required: true } }

export const WithError: Story = { args: { defaultValue: 'pizi', error: 'Ce nom est déjà pris' } }

export const Disabled: Story = { args: { disabled: true } }
