import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta: Meta<typeof Switch> = {
	title: 'Controls/Switch',
	component: Switch,
	args: { label: 'Label du switch' }
}

export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = {}

export const Checked: Story = { args: { defaultChecked: true } }

export const Color: Story = { args: { defaultChecked: true, color: 'success' } }

export const Disabled: Story = { args: { defaultChecked: true, disabled: true } }
