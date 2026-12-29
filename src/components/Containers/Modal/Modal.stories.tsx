import type { Meta, StoryObj } from '@storybook/react-vite'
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

export const Confirm: Story = {
	args: {
		actions: <>
			<ModalClose render={<Button appearance="border">Cancel</Button>}/>
			<ModalClose render={<Button>Ok</Button>}/>
		</>
	}
}

export const Fill: Story = {
	args: {
		appearance: 'fill',
		actions: <ModalClose render={<Button color="secondary">Ok</Button>}/>
	}
}

export const LongContent: Story = { args: { children: Array.from({ length: 12 }, (_, key) => <div key={key}>{paragraph}</div>) } }

export const FullScreen: Story = { args: { fullScreen: true } }
