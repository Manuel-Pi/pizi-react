import type { Meta, StoryObj } from '@storybook/react-vite'
import { faCircleNotch, faCog, faCompactDisc, faFan, faSpinner, faSync, faSyncAlt } from '../../../index'
import { Spinner } from './Spinner'

const meta: Meta<typeof Spinner> = {
	title: 'Feedback/Spinner',
	component: Spinner
}

export default meta
type Story = StoryObj<typeof Spinner>

export const Default: Story = {}

export const WithLabel: Story = { args: { label: 'Loading…' } }

/** Ready to import from pizi-react. Any other icon of Font Awesome works too */
export const Icons: Story = {
	render: args => <div className="flex flex-wrap gap-8 p-4">
		{Object.entries({ faSpinner, faCircleNotch, faSync, faSyncAlt, faCog, faFan, faCompactDisc }).map(([name, icon]) => <Spinner key={name} {...args} icon={icon} label={name}/>)}
	</div>
}
