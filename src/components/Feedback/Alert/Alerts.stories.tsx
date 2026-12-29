import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../Controls/Button/Button'
import { Alerts, showAlert } from './Alerts'

const meta: Meta<typeof Alerts> = {
	title: 'Feedback/Alerts',
	component: Alerts
}

export default meta
type Story = StoryObj<typeof Alerts>

export const Default: Story = {
	render: args => <div className="flex flex-wrap gap-2 p-4">
		{(['blue', 'success', 'warn', 'error'] as const).map(color => <Button key={color} color={color} onClick={() => showAlert(`Some ${color} alert!`, { color })}>{color}</Button>)}
		<Button appearance="border" onClick={() => showAlert('This one stays until you close it. Lorem ipsum dolor sit amet, consectetur adipiscing elit.', { color: 'main', timeout: 0 })}>Persistent</Button>
		<Alerts {...args}/>
	</div>
}
