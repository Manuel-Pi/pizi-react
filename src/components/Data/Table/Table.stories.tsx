import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { showAlert, Alerts } from '../../Feedback/Alert/Alerts'
import { Button } from '../../Controls/Button/Button'
import { Table, type TableColumn, type TableSort } from './Table'

const sizes = ['Small', 'Medium', 'Large']
const products = ['Zucchini', 'Éclair', 'apple', 'Bread 10', 'Bread 2', 'Coffee', 'Water', 'Milk', 'Honey', 'Tea', 'Sugar', 'Rice']
	.map((name, id) => ({ id, name, price: (id * 7) % 12 + 0.5, size: sizes[id % 3] }))

type Product = typeof products[number]

const columns: TableColumn<Product>[] = [
	{ title: 'Name', value: product => product.name },
	{ title: 'Price', value: product => product.price, render: product => `${product.price.toFixed(2)} €` },
	{ title: 'Size', value: product => sizes.indexOf(product.size), render: product => product.size }
]

const meta: Meta<typeof Table<Product>> = {
	title: 'Data/Table',
	component: Table,
	args: { columns, data: products, defaultSort: { title: 'Name', direction: 'ascending' }, className: 'max-h-72' }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Border: Story = { args: { appearance: 'border' } }

export const Fill: Story = { args: { appearance: 'fill' } }

export const Paginated: Story = { args: { pageSize: 5 } }

const ids = Array.from({ length: 42 }, (_, index) => index + 1)

/** The database sorts, and sends one page: the sort and the page are usually in the URL */
export const WithDatabase: Story = {
	render: ({ color, appearance, striped }) => {
		const [page, setPage] = useState(1)
		const [sort, setSort] = useState<TableSort>({ title: 'Id', direction: 'ascending' })
		const database = sort.direction === 'ascending' ? ids : ids.toReversed()
		return <Table color={color} appearance={appearance} striped={striped}
			data={database.slice((page - 1) * 5, page * 5).map(id => ({ id }))}
			columns={[{ title: 'Id', value: row => row.id }, { title: 'Name', render: row => `Item ${row.id}` }]}
			sort={sort} onSortChange={sort => { setSort(sort); setPage(1) }}
			pageSize={5} page={page} pageCount={Math.ceil(ids.length / 5)} onPageChange={setPage}/>
	}
}

/** The whole row can be clicked, and the button keeps its own action */
export const ClickableRows: Story = {
	args: {
		onRowClick: product => showAlert(`${product.name} opened`),
		columns: [...columns, { title: 'Actions', render: product => <Button size="small" color="error" appearance="simple" onClick={() => showAlert(`${product.name} deleted`, { color: 'error' })}>Delete</Button> }]
	},
	render: args => <><Table {...args}/><Alerts/></>
}

/** Sorts, changes the page and opens a row without a mouse */
export const Keyboard: Story = {
	args: { pageSize: 5, onRowClick: fn() },
	play: async ({ args, canvas, userEvent }) => {
		const press = (name: string) => {
			canvas.getByRole('button', { name }).focus()
			return userEvent.keyboard('{Enter}')
		}
		await press('Price')
		await expect(canvas.getByRole('columnheader', { name: 'Price' })).toHaveAttribute('aria-sort', 'ascending')
		await press('Page 3')
		await expect(canvas.getByText('3/3')).toBeVisible()
		await press('Coffee')
		await expect(args.onRowClick).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ name: 'Coffee' }))
	}
}

/** With `pageSize`, one row, the last page or a long text do not change the height, and the pages stay in place */
export const SameHeight: Story = {
	args: { pageSize: 5 },
	render: args => <div className="grid gap-4 sm:grid-cols-3">
		<Table {...args}/>
		<Table {...args} data={products.slice(0, 1)} onPageChange={() => {}}/>
		<Table {...args} data={products.slice(0, 5).map(product => ({ ...product, name: `${product.name} with a long name on several lines` }))}/>
	</div>,
	play: async ({ canvas, userEvent }) => {
		const tables = canvas.getAllByRole('table').map(table => table.parentElement as HTMLElement)
		const height = tables[0].offsetHeight
		// A full page fits: nothing to scroll
		await expect(tables[0].scrollHeight).toBe(tables[0].clientHeight)

		const pages = canvas.getByRole('navigation')
		const { top } = pages.getBoundingClientRect()
		await userEvent.click(canvas.getByRole('button', { name: 'Page 3' }))
		await expect(canvas.getByText('3/3')).toBeVisible()
		await expect(pages.getBoundingClientRect().top).toBe(top)
		await expect(tables.map(table => table.offsetHeight)).toEqual([height, height, height])
	}
}

/** Goes back to the top when the page or the sort changes, and the button keeps the focus */
export const BackToTop: Story = {
	args: { pageSize: 5, className: 'max-h-48' },
	play: async ({ canvas, userEvent }) => {
		const scroller = canvas.getByRole('table').parentElement as HTMLElement
		for(const name of ['Page 2', 'Price']) {
			const button = canvas.getByRole('button', { name })
			scroller.scrollTop = 50
			await expect(scroller.scrollTop).toBe(50)
			await userEvent.click(button)
			await expect(scroller.scrollTop).toBe(0)
			await expect(button).toHaveFocus()
		}
	}
}
