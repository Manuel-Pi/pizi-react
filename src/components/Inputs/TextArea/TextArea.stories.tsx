import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextArea } from './TextArea'

const meta: Meta<typeof TextArea> = {
	title: 'Inputs/TextArea',
	component: TextArea,
	args: { label: 'Commentaire', placeholder: 'Écris ici ...' }
}

export default meta
type Story = StoryObj<typeof TextArea>

export const Default: Story = {}

/** Grows with the text, then scrolls */
export const LongText: Story = { args: { defaultValue: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut accumsan lorem, nec laoreet leo. Nunc pretium eu metus a placerat. Vivamus et sollicitudin sapien, in gravida dolor.' } }

export const WithError: Story = { args: { error: 'Le commentaire est vide' } }

export const Disabled: Story = { args: { disabled: true } }
