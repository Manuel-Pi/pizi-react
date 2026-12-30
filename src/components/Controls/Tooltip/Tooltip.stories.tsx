import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { faTrash } from '@fortawesome/free-solid-svg-icons/faTrash'
import { Button } from '../Button/Button'
import { Tooltip } from './Tooltip'

const meta: Meta<typeof Tooltip> = {
	title: 'Controls/Tooltip',
	component: Tooltip,
	args: {
		text: 'Delete',
		children: <Button icon={faTrash} aria-label="Delete" className="m-10"/>
	}
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {}

/** Also shown when the button takes the focus */
export const Keyboard: Story = {
	play: async ({ userEvent }) => {
		await userEvent.tab()
		await waitFor(() => expect(screen.getByText('Delete')).toBeVisible())
	}
}
