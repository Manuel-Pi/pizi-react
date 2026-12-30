import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { faCopy } from '@fortawesome/free-solid-svg-icons/faCopy'
import { faEllipsis } from '@fortawesome/free-solid-svg-icons/faEllipsis'
import { faPen } from '@fortawesome/free-solid-svg-icons/faPen'
import { faTrash } from '@fortawesome/free-solid-svg-icons/faTrash'
import { MemoryRouter } from 'react-router'
import { Button } from '../Button/Button'
import { Menu, MenuItem } from './Menu'

const copy = fn()

const meta: Meta<typeof Menu> = {
	title: 'Controls/Menu',
	component: Menu,
	decorators: Story => <MemoryRouter><Story/></MemoryRouter>,
	args: {
		trigger: <Button appearance="simple" icon={faEllipsis} aria-label="Actions"/>,
		children: <>
			<MenuItem icon={faPen} to="/edit">Edit</MenuItem>
			<MenuItem icon={faCopy} onClick={copy}>Copy</MenuItem>
			<MenuItem disabled>Archive</MenuItem>
			<MenuItem icon={faTrash} color="error">Delete</MenuItem>
		</>
	}
}

export default meta
type Story = StoryObj<typeof Menu>

export const Default: Story = {}

/** Opens with Enter, runs the action, then the focus goes back to the button */
export const Keyboard: Story = {
	play: async ({ canvas, userEvent }) => {
		copy.mockClear()
		await userEvent.tab()
		await userEvent.keyboard('{Enter}')
		await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus())
		await expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveAttribute('href', '/edit')
		await userEvent.keyboard('{ArrowDown}{Enter}')
		await expect(copy).toHaveBeenCalledOnce()
		await waitFor(() => expect(canvas.getByRole('button', { name: 'Actions' })).toHaveFocus())
	}
}

export const Open: Story = {
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Actions' }))
		await waitFor(() => expect(screen.getByRole('menu')).toBeVisible())
	}
}
