import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './Progress'

const meta: Meta<typeof Progress> = {
	title: 'Feedback/Progress',
	component: Progress,
	args: { label: 'Sending the file', value: 40 }
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {}

export const Done: Story = { args: { value: 100, color: 'success' } }

/** Without a value, when the end is not known */
export const Unknown: Story = { args: { value: undefined } }
