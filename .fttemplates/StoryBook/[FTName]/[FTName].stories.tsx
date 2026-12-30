import type { Meta, StoryObj } from '@storybook/react-vite'
import { [FTName] } from './[FTName]'

const meta: Meta<typeof [FTName]> = {
	title: '[FTName]',
	component: [FTName],
	args: { children: 'Content' }
}

export default meta
type Story = StoryObj<typeof [FTName]>

export const Default: Story = {}
