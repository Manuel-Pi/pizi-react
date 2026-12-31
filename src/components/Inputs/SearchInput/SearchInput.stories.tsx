import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, waitFor } from 'storybook/test'
import { Button } from '../../Controls/Button/Button'
import { SearchInput } from './SearchInput'

const meta: Meta<typeof SearchInput> = {
	title: 'Inputs/SearchInput',
	component: SearchInput,
	args: { label: 'Search', onSearch: fn() }
}

export default meta
type Story = StoryObj<typeof SearchInput>

/** Only asks once, when the typing stops */
export const Default: Story = {
	play: async ({ args, canvas, userEvent }) => {
		await userEvent.type(canvas.getByRole('searchbox', { name: 'Search' }), 'pizi')
		await expect(args.onSearch).not.toHaveBeenCalled()
		await waitFor(() => expect(args.onSearch).toHaveBeenCalledExactlyOnceWith('pizi'))
	}
}

export const Slower: Story = { args: { delay: 1000 } }

/** The field follows a search that changes elsewhere: the search is usually in the URL */
export const ChangedElsewhere: Story = {
	render: args => {
		const [search, setSearch] = useState('pizi')
		return <>
			<SearchInput {...args} value={search} onSearch={setSearch}/>
			<p>Results for “{search}”</p>
			<Button onClick={() => setSearch('')}>Show all</Button>
		</>
	},
	play: async ({ canvas, userEvent }) => {
		const input = canvas.getByRole('searchbox')
		await userEvent.type(input, ' react')
		await canvas.findByText('Results for “pizi react”')
		await expect(input).toHaveValue('pizi react')
		await userEvent.click(canvas.getByRole('button', { name: 'Show all' }))
		await expect(input).toHaveValue('')
	}
}

/** Nothing is asked after leaving the page */
export const Left: Story = {
	args: { delay: 500 },
	render: args => {
		const [left, setLeft] = useState(false)
		return left ? <p>Another page</p> : <><SearchInput {...args}/><Button onClick={() => setLeft(true)}>Leave</Button></>
	},
	play: async ({ args, canvas, userEvent }) => {
		await userEvent.type(canvas.getByRole('searchbox'), 'p')
		await userEvent.click(canvas.getByRole('button', { name: 'Leave' }))
		await new Promise(resolve => setTimeout(resolve, 600))
		await expect(args.onSearch).not.toHaveBeenCalled()
	}
}
