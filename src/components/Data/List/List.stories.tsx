import type { Meta, StoryObj } from '@storybook/react-vite'
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons'
import { List, ListItem } from './List'

const meta: Meta<typeof List> = {
	title: 'Data/List',
	component: List,
	args: {
		children: <>
			<ListItem>Milk</ListItem>
			<ListItem>Bread</ListItem>
			<ListItem>Coffee</ListItem>
		</>
	}
}

export default meta
type Story = StoryObj<typeof List>

export const Default: Story = {}

export const Numbered: Story = { args: { numbered: true } }

export const WithIcon: Story = { args: { icon: faCheck, color: 'success' } }

export const WithSign: Story = { args: { icon: '→' } }

/** An item can have its own icon and color */
export const IconByItem: Story = {
	args: {
		icon: faCheck,
		color: 'success',
		children: <>
			<ListItem>Milk</ListItem>
			<ListItem icon={faXmark} color="error">Bread, which has a much longer text than the others: when it goes to the next line, it stays aligned and does not go under the icon</ListItem>
			<ListItem>Coffee</ListItem>
		</>
	}
}

export const Nested: Story = {
	args: {
		numbered: true,
		children: <>
			<ListItem>Milk</ListItem>
			<ListItem>Bread<List><ListItem>White</ListItem><ListItem>Brown</ListItem></List></ListItem>
			<ListItem>Coffee</ListItem>
		</>
	}
}
