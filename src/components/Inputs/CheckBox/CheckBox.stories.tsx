import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckBox } from './CheckBox'

const meta: Meta<typeof CheckBox> = {
	title: 'Inputs/CheckBox',
	component: CheckBox,
	args: { label: 'This is a checkbox' }
}

export default meta
type Story = StoryObj<typeof CheckBox>

export const Default: Story = {}

export const Checked: Story = { args: { defaultChecked: true } }

export const WithError: Story = { args: { error: 'Il faut accepter les conditions' } }

export const Disabled: Story = { args: { defaultChecked: true, disabled: true } }
