import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pagination } from './Pagination'

const meta: Meta<typeof Pagination> = {
	title: 'Controls/Pagination',
	component: Pagination,
	args: { page: 1, pageCount: 10 },
	render: args => {
		const [page, setPage] = useState(args.page)
		return <Pagination {...args} page={page} onPageChange={setPage}/>
	}
}

export default meta
type Story = StoryObj<typeof Pagination>

export const Default: Story = {}

export const Border: Story = { args: { appearance: 'border' } }

export const Simple: Story = { args: { appearance: 'simple' } }
