import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table, type TableSort } from '../../Data/Table/Table'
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

const ids = Array.from({ length: 42 }, (_, index) => index + 1)

/** The database sorts, and sends one page: the sort and the page are usually in the URL */
export const WithDatabase: Story = {
	render: args => {
		const [page, setPage] = useState(1)
		const [sort, setSort] = useState<TableSort>({ title: 'Id', direction: 'ascending' })
		const database = sort.direction === 'ascending' ? ids : ids.toReversed()
		return <div className="flex flex-col gap-2">
			<Table data={database.slice((page - 1) * 5, page * 5).map(id => ({ id }))} columns={[{ title: 'Id', value: row => row.id }, { title: 'Name', render: row => `Item ${row.id}` }]}
				sort={sort} onSortChange={sort => { setSort(sort); setPage(1) }}/>
			<Pagination {...args} page={page} pageCount={Math.ceil(ids.length / 5)} onPageChange={setPage}/>
		</div>
	}
}
