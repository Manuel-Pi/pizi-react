import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './Avatar'

const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#85c1e9"/><circle cx="5" cy="4" r="2" fill="#111"/><circle cx="5" cy="10" r="4" fill="#111"/></svg>')}`

const meta: Meta<typeof Avatar> = {
	title: 'Data/Avatar',
	component: Avatar,
	args: { name: 'Ada Lovelace' }
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Default: Story = {}

export const Picture: Story = { args: { src: picture } }

/** The initials come back when the picture does not load */
export const BrokenPicture: Story = { args: { src: 'data:image/png;base64,broken' } }

export const Sizes: Story = {
	render: args => <div className="flex items-center gap-3 p-4">
		{(['small', 'medium', 'large'] as const).map(size => <Avatar key={size} {...args} size={size}/>)}
		{(['blue', 'success', 'error'] as const).map(color => <Avatar key={color} {...args} color={color}/>)}
	</div>
}
