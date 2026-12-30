import type { Meta, StoryObj } from '@storybook/react-vite'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { ErrorScreen } from './ErrorScreen'

const Crash = () => { throw new Error('A bug in the page') }

const meta: Meta<typeof ErrorScreen> = {
	title: 'Feedback/ErrorScreen',
	component: ErrorScreen
}

export default meta
type Story = StoryObj<typeof ErrorScreen>

export const NotFound: Story = {
	render: args => <RouterProvider router={createMemoryRouter([{ path: '/', element: <p>Homepage</p>, errorElement: <ErrorScreen {...args}/> }], { initialEntries: ['/missing'] })}/>
}

export const UnexpectedError: Story = {
	render: args => <RouterProvider router={createMemoryRouter([{ path: '/', element: <Crash/>, errorElement: <ErrorScreen {...args}/> }])}/>
}
