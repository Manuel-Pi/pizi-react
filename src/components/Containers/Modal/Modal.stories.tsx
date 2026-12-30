import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { Button } from '../../Controls/Button/Button'
import { Modal, ModalClose } from './Modal'

const paragraph = <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut accumsan lorem, nec laoreet leo. Nunc pretium eu metus a placerat. Vivamus et sollicitudin sapien, in gravida dolor. Vivamus efficitur a ipsum scelerisque pulvinar.</p>

const meta: Meta<typeof Modal> = {
	title: 'Containers/Modal',
	component: Modal,
	args: {
		title: 'Modal Title',
		trigger: <Button className="m-4">Open modal</Button>,
		defaultOpen: true,
		children: paragraph
	}
}

export default meta
type Story = StoryObj<typeof Modal>

export const Default: Story = {}

/** The action on the right, named by a verb. In red when it cannot be undone */
export const Confirm: Story = {
	args: {
		title: 'Delete the invoice?',
		children: <p>It cannot be recovered.</p>,
		actions: <>
			<ModalClose render={<Button appearance="simple">Cancel</Button>}/>
			<ModalClose render={<Button color="error">Delete</Button>}/>
		</>
	}
}

export const Border: Story = { args: { appearance: 'border' } }

export const Fill: Story = {
	args: {
		appearance: 'fill',
		children: <><h3>Heading</h3><p>A text with <a href="#top">a link</a>.</p></>,
		actions: <ModalClose render={<Button>Ok</Button>}/>
	}
}

export const LongContent: Story = { args: { children: Array.from({ length: 12 }, (_, key) => <div key={key}>{paragraph}</div>) } }

export const FullScreen: Story = { args: { fullScreen: true } }

/** A modal opened from another one, which gets darker too */
export const Nested: Story = {
	args: {
		title: 'Edit the invoice',
		children: <Modal title="Delete the invoice?" trigger={<Button color="error" appearance="border">Delete</Button>}>It cannot be recovered.</Modal>
	},
	play: async ({ userEvent }) => {
		await userEvent.click(await screen.findByRole('button', { name: 'Delete' }))
		await screen.findByRole('dialog', { name: 'Delete the invoice?' })
		await expect(document.querySelectorAll('.bg-black\\/60')).toHaveLength(2)
	}
}

/** The focus goes in the modal, stays there, then comes back to the button */
export const Keyboard: Story = {
	args: { defaultOpen: false },
	play: async ({ canvas, userEvent }) => {
		const trigger = canvas.getByRole('button', { name: 'Open modal' })
		await userEvent.tab()
		await userEvent.keyboard('{Enter}')
		const modal = await screen.findByRole('dialog', { name: 'Modal Title' })
		for(let i = 0; i < 4; i++) {
			await waitFor(() => expect(modal).toContainElement(document.activeElement as HTMLElement))
			await userEvent.tab()
		}
		await userEvent.keyboard('{Escape}')
		await waitFor(() => expect(trigger).toHaveFocus())
		await waitFor(() => expect(modal).not.toBeInTheDocument())
	}
}
