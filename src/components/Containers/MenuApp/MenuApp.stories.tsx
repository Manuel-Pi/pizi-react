import { faArchway } from '@fortawesome/free-solid-svg-icons/faArchway'
import { faComments } from '@fortawesome/free-solid-svg-icons/faComments'
import { faCompass } from '@fortawesome/free-solid-svg-icons/faCompass'
import { faHeadphones } from '@fortawesome/free-solid-svg-icons/faHeadphones'
import { faHouse } from '@fortawesome/free-solid-svg-icons/faHouse'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter, useLocation } from 'react-router'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from '../../Controls/Button/Button'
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

export const Fill: Story = { args: { appearance: 'fill' } }

export const TopAndBottom: Story = { args: { menuTop: <p>Shown above the links</p>, menuBottom: <p>Shown below the links</p> } }

const onChat = fn()

/** A long name is cut, and the actions still work when the menu is open */
export const Actions: Story = {
	globals: { viewport: { value: 'mobile1' } },
	args: {
		user: 'Marie-Antoinette de la Tour-Saint-Germain',
		actions: <Button appearance="simple" icon={faComments} aria-label="Chat" className="[&_svg]:size-6" onClick={onChat}/>
	},
	play: async ({ canvas, userEvent }) => {
		onChat.mockClear()
		const chat = canvas.getByRole('button', { name: 'Chat' }), menu = canvas.getByRole('button', { name: 'Menu' })
		await expect(chat.getBoundingClientRect().right).toBeLessThan(menu.getBoundingClientRect().left)
		await expect(menu.getBoundingClientRect().right).toBeLessThanOrEqual(innerWidth)

		await userEvent.click(menu)
		await screen.findByRole('dialog', { name: 'Menu' })
		await expect(canvas.getByRole('button', { name: 'Chat' })).toBe(chat)
		await userEvent.click(chat)
		await expect(onChat).toHaveBeenCalledOnce()
	}
}

/** The name of the app stays whole: only a long username is cut */
export const Title: Story = {
	globals: { viewport: { value: 'mobile1' } },
	args: { ...Actions.args, title: 'Pizi Pizza' },
	play: async ({ canvas }) => {
		const home = canvas.getByRole('link', { name: 'Home Pizi Pizza' }), user = canvas.getByText(/^Marie/)
		const parts = [home, canvas.getByRole('button', { name: 'Chat' }), user, canvas.getByRole('button', { name: 'Menu' })].map(part => part.getBoundingClientRect())
		for(const [index, { left }] of parts.entries()) await expect(left).toBeGreaterThanOrEqual(parts[index - 1]?.right ?? 0)
		await expect(parts[3].right).toBeLessThanOrEqual(innerWidth)
		await expect(home.scrollWidth).toBe(home.clientWidth)
		await expect(user.scrollWidth).toBeGreaterThan(user.clientWidth)
	}
}

/** On a phone, the button at the bottom stays visible */
export const Phone: Story = {
	globals: { viewport: { value: 'mobile1' } },
	args: {
		links: ['Account', 'Apps', 'Users', 'Sessions', 'Settings'].map((title, index) => ({ to: `/${index}`, title, icon: faHouse })),
		menuBottom: <Button appearance="border">Log out</Button>
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Menu' }))
		const button = await screen.findByRole('button', { name: 'Log out' })
		await waitFor(() => expect(button.getBoundingClientRect().bottom).toBeLessThan(innerHeight))
	}
}
