import React from 'react'
import { Pagination } from './Pagination'
import { defaultProps } from '../../../utils/PiziComponent/PiziComponent'
import { Table } from '../../Data/Table/Table'
import { useState } from 'storybook/preview-api'
import { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof Pagination> =  {
	title: 'Controls/Pagination',
	component: Pagination,
	argTypes: {
		display: {
		  defaultValue: defaultProps.display
		},
		color: {
		  defaultValue: defaultProps.color
		},
		appearance: {
		  defaultValue: defaultProps.appearance
		}
	}
}
  
export default meta
type Story = StoryObj<typeof Pagination>

const data = Array.from({ length: 100 }, (_, id) => ({ id }))
const columns = [1, 2, 3, 4].map(column => ({ title: `header ${column}`, value: (row: { id: number }) => `data ${row.id}-${column}` }))

const Template = (props: any) => {
	const [paginatedData, setData] = useState(props.data)
	return 	<>
				<Table columns={columns} data={paginatedData}/>
				<div style={{height:"10px"}}></div>
				<Pagination {...props} onChange={setData}/>
			</>
}

export const Default: Story = {
	render: Template,
	args: {
		data
	}
}