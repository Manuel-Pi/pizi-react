import React from 'react'
import { defaultProps } from '../../../utils/PiziComponent/PiziComponent'
import { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from './Link'
import { MemoryRouter } from 'react-router'

const meta: Meta<typeof Link> = {
	title: 'Typography/Links',
	component: Link,
	argTypes: {
		display: {
		  defaultValue: defaultProps.display
		},
		color: {
		  defaultValue: defaultProps.color
		}
	}
}

export default meta
type Story = StoryObj<typeof Link>

const Template = (args: any) => <MemoryRouter initialEntries={['/']}><Link {...args}>Link test</Link></MemoryRouter>

export const Default: Story = {
	render: Template,
	args: {
		to: "/fake"
	}
}
