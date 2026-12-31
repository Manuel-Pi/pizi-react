import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { showAlert, Alerts } from '../../Feedback/Alert/Alerts'
import { Button } from '../../Controls/Button/Button'
import { Table, type TableColumn, type TableFilters, type TableSort } from './Table'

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

/** The text is searched without case nor accents. Closing a filter at once, or going to another one, loses nothing */
export const Filters: Story = {
	args: { pageSize: 5, columns: columns.map(column => column.title === 'Size' ? column : { ...column, filter: 'text' }) },
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Page 3' }))
		for(const [name, text] of [['Filter Name', 'ECL'], ['Filter Price', '.5']]) {
			await userEvent.click(canvas.getByRole('button', { name }))
			await userEvent.type(await screen.findByRole('searchbox', { name }), `${text}{Escape}`)
		}
		await waitFor(() => expect(canvas.getByRole('button', { name: 'Filter Price: .5' })).toHaveFocus())
		await expect(canvas.getByRole('button', { name: 'Filter Name: ECL' })).toBeVisible()
		await expect(canvas.getAllByRole('row')).toHaveLength(2)
		await expect(canvas.getByRole('cell', { name: 'Éclair' })).toBeVisible()
		await expect(canvas.queryByRole('navigation')).toBeNull()
		await expect(canvas.getByRole('columnheader', { name: 'Name' })).toHaveAttribute('aria-sort', 'ascending')
	}
}

const ids = Array.from({ length: 42 }, (_, index) => index + 1)

/** The database filters, sorts, and sends one page: all this is usually in the URL */
export const WithDatabase: Story = {
	render: ({ color, appearance, striped }) => {
		const [page, setPage] = useState(1)
		const [sort, setSort] = useState<TableSort>({ title: 'Id', direction: 'ascending' })
		const [filters, setFilters] = useState<TableFilters>({})
		const found = ids.filter(id => `Item ${id}`.includes(filters.Name ?? ''))
		const database = sort.direction === 'ascending' ? found : found.toReversed()
		return <Table color={color} appearance={appearance} striped={striped}
			data={database.slice((page - 1) * 5, page * 5).map(id => ({ id }))}
			columns={[{ title: 'Id', value: row => row.id }, { title: 'Name', render: row => `Item ${row.id}`, filter: 'text' }]}
			filters={filters} onFiltersChange={filters => { setFilters(filters); setPage(1) }}
			sort={sort} onSortChange={sort => { setSort(sort); setPage(1) }}
			pageSize={5} page={page} pageCount={Math.ceil(found.length / 5)} onPageChange={setPage}/>
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Filter Name' }))
		await userEvent.type(await screen.findByRole('searchbox'), '4')
		await waitFor(() => expect(canvas.getAllByRole('row').map(row => row.textContent).slice(1)).toEqual(['4Item 4', '14Item 14', '24Item 24', '34Item 34', '40Item 40']))
		await expect(canvas.getByText('1/2')).toBeVisible()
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

/** On the row or on its first column, but not on a button of the row */
export const DoubleClick: Story = {
	args: {
		onRowClick: fn(),
		onRowDoubleClick: fn(),
		columns: [...columns, { title: 'Actions', render: () => <Button size="small">Delete</Button> }]
	},
	play: async ({ args, canvas, userEvent }) => {
		await userEvent.dblClick(canvas.getByRole('cell', { name: '11.50 €' }))
		await userEvent.dblClick(canvas.getByRole('button', { name: 'Coffee' }))
		await userEvent.dblClick(canvas.getAllByRole('button', { name: 'Delete' })[0])
		const coffee = expect.objectContaining({ name: 'Coffee' })
		await expect(args.onRowDoubleClick).toHaveBeenCalledTimes(2)
		await expect(args.onRowDoubleClick).toHaveBeenNthCalledWith(1, coffee)
		await expect(args.onRowDoubleClick).toHaveBeenNthCalledWith(2, coffee)
	}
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
