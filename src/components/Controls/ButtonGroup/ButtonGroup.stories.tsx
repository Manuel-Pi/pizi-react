import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { faInfo } from '@fortawesome/free-solid-svg-icons/faInfo'
import { faMinus } from '@fortawesome/free-solid-svg-icons/faMinus'
import { faPlus } from '@fortawesome/free-solid-svg-icons/faPlus'
import { Modal, ModalClose } from '../../Containers/Modal/Modal'
import { Table } from '../../Data/Table/Table'
import { Button } from '../Button/Button'
import { Menu, MenuItem } from '../Menu/Menu'
import { Tooltip } from '../Tooltip/Tooltip'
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
			<Button key="cancel" appearance="simple" className="ml-auto">Cancel</Button>,
			<Button key="confirm">Confirm</Button>
		]
	}
}

export default meta
type Story = StoryObj<typeof ButtonGroup>

export const Default: Story = {}

export const LineAtTheBottom: Story = { args: { line: 'bottom' } }

export const AlignRight: Story = { args: { align: 'right', children: [<Button key="cancel">Cancel</Button>, <Button key="confirm" appearance="fill">Confirm</Button>] } }

/** Without a color, the buttons stand out on the bar */
export const Fill: Story = {
	args: { appearance: 'fill' },
	play: async ({ canvas }) => {
		const background = (element: Element) => getComputedStyle(element).backgroundColor
		await expect(background(canvas.getByRole('button', { name: 'Confirm' }))).not.toBe(background(canvas.getByRole('toolbar')))
	}
}

export const Border: Story = { args: { appearance: 'border' } }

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

/** The arrows also reach the buttons of a Tooltip, a Menu or a Modal */
export const WithPopups: Story = {
	args: {
		children: [
			<Tooltip key="add" text="Add"><Button icon={faPlus} aria-label="Add"/></Tooltip>,
			<Menu key="more" trigger={<Button>More</Button>}><MenuItem>Copy</MenuItem></Menu>,
			<Modal key="info" title="Information" trigger={<Button icon={faInfo} aria-label="Information"/>}>Some text</Modal>
		]
	},
	play: async ({ canvas, userEvent }) => {
		const hasFocus = (name: string) => waitFor(() => expect(canvas.getByRole('button', { name })).toHaveFocus())
		await userEvent.tab()
		await hasFocus('Add')
		await userEvent.keyboard('{ArrowRight}')
		await hasFocus('More')
		await userEvent.keyboard('{ArrowRight}')
		await hasFocus('Information')
		await userEvent.keyboard('{Enter}')
		await waitFor(() => expect(screen.getByRole('dialog', { name: 'Information' })).toBeVisible())
	}
}

/** The arrows skip a disabled button, and loop */
export const Keyboard: Story = {
	play: async ({ canvas, userEvent }) => {
		const hasFocus = (name: string) => waitFor(() => expect(canvas.getByRole('button', { name })).toHaveFocus())
		await userEvent.tab()
		await hasFocus('Add')
		await userEvent.keyboard('{ArrowRight}')
		await hasFocus('Information')
		await userEvent.keyboard('{ArrowLeft}')
		await hasFocus('Add')
		await userEvent.keyboard('{ArrowLeft}')
		await hasFocus('Confirm')
		await userEvent.tab()
		await expect(canvas.getByRole('toolbar')).not.toContainElement(document.activeElement as HTMLElement)
	}
}
