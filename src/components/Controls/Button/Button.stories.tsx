import type { Meta, StoryObj } from '@storybook/react-vite'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
	title: 'Controls/Button',
	component: Button,
	args: { children: 'Test Button' }
}

export default meta
type Story = StoryObj<typeof Button>

export const Default: Story = {}

export const Disabled: Story = { args: { disabled: true } }

export const Icon: Story = { render: () => <Button icon={<FontAwesomeIcon icon="check"/>} aria-label="Valider"/> }

export const IconAndText: Story = { args: { children: <><FontAwesomeIcon icon="check"/> Test Button</> } }

export const All: Story = {
	render: () => <div className="flex flex-col gap-4 p-4">
		{(['fill', 'border', 'simple'] as const).map(appearance => <div key={appearance} className="flex flex-wrap items-center gap-3">
			{(['main', 'teritary', 'blue', 'success', 'warn', 'error'] as const).map(color => <Button key={color} color={color} appearance={appearance}>{color}</Button>)}
		</div>)}
		<div className="flex flex-wrap items-center gap-3">
			{(['small', 'medium', 'large'] as const).map(size => <Button key={size} size={size}>{size}</Button>)}
		</div>
	</div>
}
