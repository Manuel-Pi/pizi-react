import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { BackLink } from './BackLink'

const meta: Meta<typeof BackLink> = {
	title: 'Controls/BackLink',
	component: BackLink,
	decorators: Story => <MemoryRouter><Story/><h1>Ada</h1></MemoryRouter>,
	args: { to: '/users', children: 'Users' }
}

export default meta
type Story = StoryObj<typeof BackLink>

export const Default: Story = {}
