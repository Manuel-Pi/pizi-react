import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion, AccordionItem } from './Accordion'

const paragraph = <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut accumsan lorem, nec laoreet leo. Nunc pretium eu metus a placerat. Vivamus et sollicitudin sapien, in gravida dolor.</p>

const meta: Meta<typeof Accordion> = {
	title: 'Containers/Accordion',
	component: Accordion,
	args: {
		className: 'max-w-3xl',
		defaultValue: ['1'],
		children: ['1', '2', '3'].map(value => <AccordionItem key={value} value={value} title={`Item ${value}`}>{paragraph}</AccordionItem>)
	}
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Default: Story = {}

export const Border: Story = { args: { appearance: 'border' } }

export const Simple: Story = { args: { appearance: 'simple' } }

export const Multiple: Story = { args: { multiple: true, defaultValue: ['1', '3'] } }
