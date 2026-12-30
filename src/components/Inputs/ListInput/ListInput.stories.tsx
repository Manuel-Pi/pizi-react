import React from 'react'
import { defaultProps } from '../../../utils/PiziComponent/PiziComponent'
import { ListInput } from './ListInput'
import { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof ListInput> = {
	title: 'Inputs/ListInput',
	component: ListInput,
	parameters: { a11y: { test: 'todo' } },
	argTypes: {
		display: {
		  defaultValue: defaultProps.display
		},
		color: {
		  defaultValue: defaultProps.color
		},
		appearance: {
		  defaultValue: defaultProps.appearance
		}
	}
}

export default meta
type Story = StoryObj<typeof ListInput>

const Template = (args: any) => <ListInput values={[]} {...args}></ListInput>

export const Horizontal: Story = {
	render: Template,
	args: {
		label: "Label for list input",
		type: 'horizontal',
		values: ["uno", "dos", "tres", "quatro", "cinco", "seis", "siete", "ocho", "nueve", "asdasdasdasd sadasd sad"],
		defaultValue: "seis"
	}
}

export const Vertical: Story = {
	render: Template,
	args: {
		label: "Label for list input",
		type: 'vertical',
		values: ["uno", "dos", "tres", "quatro", "cinco", "seis", "siete", "ocho", "nueve", "asdasdasdasd sadasd sad"],
		defaultValue: "seis"
	}
}