import { faUsers } from '@fortawesome/free-solid-svg-icons/faUsers'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { Stat } from './Stat'

const meta: Meta<typeof Stat> = {
	title: 'Data/Stat',
	component: Stat,
	decorators: Story => <MemoryRouter><Story/></MemoryRouter>,
	args: { value: 128, label: 'Users', icon: faUsers }
}

export default meta
type Story = StoryObj<typeof Stat>

export const Default: Story = {}

export const WithLink: Story = { args: { to: '/users' } }

export const Grid: Story = {
	render: args => <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
		<Stat {...args} to="/users"/>
		<Stat {...args} value={7} label="Sessions" color="success"/>
		<Stat {...args} value="99+" label="Unread messages" color="blue" icon={undefined}/>
	</div>
}
