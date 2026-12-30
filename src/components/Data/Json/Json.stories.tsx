import type { Meta, StoryObj } from '@storybook/react-vite'
import { Json } from './Json'

const meta: Meta<typeof Json> = {
	title: 'Data/Json',
	component: Json,
	args: {
		json: [
			{
				id: '660c48dbdea421278941c5fb',
				name: 'Stark Murray',
				age: 38,
				active: true,
				picture: 'https://localhost:2200/',
				email: 'starkmurray@imageflow.com',
				about: 'Exercitation mollit dolor sit id ipsum amet adipisicing aliquip do ullamco cillum nostrud dolor. Sunt nostrud veniam irure tempor exercitation veniam ex. Occaecat reprehenderit eiusmod ut pariatur consequat aute culpa.',
				registered: new Date('2016-02-01T07:50:52Z'),
				tags: ['consequat', 'fugiat', 'occaecat'],
				friends: [{ id: 0, name: 'Andrea Greer' }, { id: 1, name: 'Tami Woodard' }]
			},
			{ id: '660c48db053cbec12235a313', name: 'Valentine Irwin', age: null, active: false, about: '', tags: [] }
		]
	}
}

export default meta
type Story = StoryObj<typeof Json>

export const Default: Story = {}

export const Color: Story = { args: { color: 'blue' } }
