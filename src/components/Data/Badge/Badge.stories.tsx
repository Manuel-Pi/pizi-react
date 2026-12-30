import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../Controls/Button/Button'
import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
	title: 'Data/Badge',
	component: Badge,
	args: { children: 'Active' }
}

export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {}

export const All: Story = {
	render: () => <div className="flex flex-col gap-4 p-4">
		{(['simple', 'border', 'fill'] as const).map(appearance => <div key={appearance} className="flex flex-wrap gap-3">
			{(['main', 'tertiary', 'blue', 'success', 'warn', 'error'] as const).map(color => <Badge key={color} color={color} appearance={appearance}>{color}</Badge>)}
		</div>)}
		<div><Button appearance="border">Messages <Badge appearance="fill">3</Badge></Button></div>
	</div>
}
