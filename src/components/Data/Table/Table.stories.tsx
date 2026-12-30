import type { Meta, StoryObj } from '@storybook/react-vite'
import { showAlert, Alerts } from '../../Feedback/Alert/Alerts'
import { Button } from '../../Controls/Button/Button'
import { Table, type TableColumn } from './Table'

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

export const Simple: Story = { args: { appearance: 'simple' } }

export const Paginated: Story = { args: { pageSize: 5 } }

/** The whole row can be clicked, and the button keeps its own action */
export const ClickableRows: Story = {
	args: {
		onRowClick: product => showAlert(`${product.name} opened`),
		columns: [...columns, { title: 'Actions', render: product => <Button size="small" color="secondary" onClick={() => showAlert(`${product.name} deleted`, { color: 'error' })}>Delete</Button> }]
	},
	render: args => <><Table {...args}/><Alerts/></>
}
