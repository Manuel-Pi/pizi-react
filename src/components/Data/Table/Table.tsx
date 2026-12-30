import { useState, type ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { filled } from '../../../utils/styles'

type Value = string | number | null | undefined

// A fixed language: the server and the browser must sort in the same order
const collator = new Intl.Collator('en', { numeric: true })
const compare = (a: Value, b: Value) => typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a ?? ''), String(b ?? ''))

const tables: Record<Appeareance, string> = {
	fill: filled,
	border: 'border-3 border-(--tone) text-(--tone)',
	simple: 'text-(--tone)'
}

// The titles stay visible on top of the rows: they need a background, and a shadow or a line to stand out
const heads: Record<Appeareance, string> = {
	fill: 'bg-(--tone) after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-2 after:bg-linear-to-b after:from-black/25 after:to-transparent',
	border: 'border-b-3 border-(--tone) bg-surface',
	simple: 'border-b border-(--tone)/30 bg-surface'
}

export interface TableColumn<Row> {
	title: string
	/** Sorts the column, and is shown if there is no `render`. Without it, the column cannot be sorted */
	value?: (row: Row) => Value
	render?: (row: Row) => ReactNode
}

export interface TableSort {
	title: string
	direction: 'ascending' | 'descending'
}

export interface TableProps<Row> {
	columns: TableColumn<Row>[]
	data: Row[]
	defaultSort?: TableSort
	/** Makes the rows clickable, and shows the last one clicked. The first column becomes a button for the keyboard: it cannot contain a link or a button */
	onRowClick?: (row: Row) => void
	striped?: boolean
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const Table = <Row extends { id: string | number }>({ columns, data, defaultSort, onRowClick, striped = true, color = 'main', appearance = 'fill', className }: TableProps<Row>) => {
	const [sort, setSort] = useState(defaultSort)
	const [selected, setSelected] = useState<Row['id']>()
	const value = columns.find(({ title }) => title === sort?.title)?.value
	const order = sort?.direction === 'descending' ? -1 : 1
	const rows = value ? [...data].sort((a, b) => order * compare(value(a), value(b))) : data

	const select = (row: Row) => {
		setSelected(row.id)
		onRowClick?.(row)
	}

	return <div data-tone={color} className={twMerge('isolate overflow-auto rounded-(--radius-pizi) font-light', tables[appearance], className)}>
		<table className="w-full border-separate border-spacing-0 text-left">
			<thead>
				<tr>
					{columns.map(({ title, value }) => {
						const direction = title === sort?.title ? sort.direction : undefined
						return <th key={title} scope="col" aria-sort={direction} className={twMerge('sticky top-0 z-1 px-[0.6rem] py-1.5 text-lg font-light whitespace-nowrap sm:text-[1.4rem]', heads[appearance])}>
							{value ? <button type="button" className="group flex cursor-pointer items-center gap-2 outline-offset-2 outline-current focus-visible:outline-2"
								onClick={() => setSort({ title, direction: direction === 'ascending' ? 'descending' : 'ascending' })}>
								{title}
								<svg viewBox="0 0 24 24" aria-hidden className={twMerge('size-[0.8em] fill-none stroke-current stroke-2', !direction && 'opacity-0 group-hover:opacity-50', direction === 'descending' && 'rotate-180')}>
									<path d="M12 21V4M5 11l7-7 7 7"/>
								</svg>
							</button> : title}
						</th>
					})}
				</tr>
			</thead>
			<tbody>
				{rows.map(row => <tr key={row.id} className={twMerge(onRowClick && 'cursor-pointer transition-colors', row.id === selected
						? appearance === 'fill' ? 'bg-(--on-tone) text-(--tone)' : 'bg-(--tone) text-(--on-tone)'
						: [striped && 'even:bg-current/10', onRowClick && 'hover:bg-current/15 active:bg-current/30'])}
					// A link, a button or a field of the row keeps its own click
					onClick={onRowClick && (({ target, currentTarget }) => (target as Element).closest('tr, a, button, label, input, select, textarea, [tabindex]') === currentTarget && select(row))}>
					{columns.map(({ title, value, render }, index) => {
						const content = render ? render(row) : value?.(row)
						return <td key={title} className="px-[0.6rem] py-[0.4rem]">
							{onRowClick && index === 0 ? <button type="button" aria-current={row.id === selected} className="cursor-pointer text-left outline-offset-2 outline-current focus-visible:outline-2" onClick={() => select(row)}>{content}</button> : content}
						</td>
					})}
				</tr>)}
			</tbody>
		</table>
	</div>
}
