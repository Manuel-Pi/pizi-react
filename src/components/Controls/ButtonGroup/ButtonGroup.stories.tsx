import type { Meta, StoryObj } from '@storybook/react-vite'
import { faInfo } from '@fortawesome/free-solid-svg-icons/faInfo'
import { faMinus } from '@fortawesome/free-solid-svg-icons/faMinus'
import { faPlus } from '@fortawesome/free-solid-svg-icons/faPlus'
import { Modal, ModalClose } from '../../Containers/Modal/Modal'
import { Table } from '../../Data/Table/Table'
import { Button } from '../Button/Button'
import { ButtonGroup } from './ButtonGroup'

const meta: Meta<typeof ButtonGroup> = {
	title: 'Controls/Button Group',
	component: ButtonGroup,
	args: {
		'aria-label': 'Actions',
		children: [
			<Button key="add" icon={faPlus} aria-label="Add"/>,
			<Button key="remove" icon={faMinus} aria-label="Remove" disabled/>,
			<Button key="info" icon={faInfo} aria-label="Information"/>,
			<Button key="cancel" appearance="border" className="ml-auto">Cancel</Button>,
			<Button key="confirm">Confirm</Button>
		]
	}
}

export default meta
type Story = StoryObj<typeof ButtonGroup>

export const Default: Story = {}

export const Border: Story = { args: { appearance: 'border' } }

export const Simple: Story = { args: { appearance: 'simple' } }

/** The button of a modal takes the color of the bar too, and an explicit color wins */
export const WithTable: Story = {
	args: {
		'aria-label': 'Fruits',
		children: [
			<Button key="add" icon={faPlus}>Add</Button>,
			<Modal key="delete" title="Delete everything?" trigger={<Button appearance="border" className="ml-auto">Delete</Button>}
				actions={<ModalClose render={<Button color="error">Delete</Button>}/>}>
				This cannot be undone.
			</Modal>,
			<Button key="save" color="success">Save</Button>
		]
	},
	render: args => <div className="flex flex-col gap-2">
		<ButtonGroup {...args}/>
		<Table color={args.color} appearance={args.appearance} data={['Apple', 'Pear', 'Plum'].map(id => ({ id }))} columns={[{ title: 'Name', value: row => row.id }]}/>
	</div>
}
