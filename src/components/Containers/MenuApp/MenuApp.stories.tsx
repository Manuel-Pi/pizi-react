import { faArchway } from '@fortawesome/free-solid-svg-icons/faArchway'
import { faCompass } from '@fortawesome/free-solid-svg-icons/faCompass'
import { faHeadphones } from '@fortawesome/free-solid-svg-icons/faHeadphones'
import { faHouse } from '@fortawesome/free-solid-svg-icons/faHouse'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter, useLocation } from 'react-router'
import { MenuApp } from './MenuApp'

const Page = () => <div className="p-4">
	<h1>Page {useLocation().pathname}</h1>
	{Array.from({ length: 12 }, (_, index) => <p key={index}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut accumsan lorem, nec laoreet leo. Nunc pretium eu metus a placerat. Vivamus et sollicitudin sapien, in gravida dolor.</p>)}
</div>

/** In an app with React Router, put `<Outlet/>` in it */
const meta: Meta<typeof MenuApp> = {
	title: 'Containers/MenuApp',
	component: MenuApp,
	decorators: Story => <MemoryRouter><Story/></MemoryRouter>,
	args: {
		logo: <svg viewBox="0 0 24 24" role="img" aria-label="Home" className="size-9 fill-none stroke-current stroke-2"><circle cx="12" cy="12" r="10"/><path d="M7 16l5-9 5 9M9 13h6"/></svg>,
		user: 'Pizi',
		links: [
			{ to: '/', title: 'Home', icon: faHouse },
			{ to: '/test1', title: 'Test', icon: faHeadphones },
			{ to: '/test2', title: 'Test 2', icon: faCompass },
			{ to: '/test3', title: 'Test 3', icon: faArchway }
		],
		children: <Page/>
	}
}

export default meta
type Story = StoryObj<typeof MenuApp>

export const Default: Story = {}

export const Border: Story = { args: { appearance: 'border' } }

export const Simple: Story = { args: { appearance: 'simple' } }

export const TopAndBottom: Story = { args: { menuTop: <p>Shown above the links</p>, menuBottom: <p>Shown below the links</p> } }
