import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Autocomplete } from '@base-ui/react/autocomplete'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { boxes, filled } from '../../../utils/styles'
import { Pagination } from '../../Controls/Pagination/Pagination'
import { ColumnFilter } from './ColumnFilter'

type Value = string | number | null | undefined

// A fixed language: the server and the browser must sort in the same order
const collator = new Intl.Collator('en', { numeric: true })
const compare = (a: Value, b: Value) => typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a ?? ''), String(b ?? ''))

const shadow = 'after:pointer-events-none after:absolute after:inset-x-0 after:h-2 after:from-black/25 after:to-transparent'

// The titles and the pages stay visible on top of the rows: they need a background, and a shadow or a line to stand out
const heads: Record<Appeareance, string> = {
	fill: `bg-(--tone) after:top-full after:bg-linear-to-b ${shadow}`,
	border: 'border-b border-(--tone) bg-surface text-(--tone)',
	simple: 'border-b border-(--tone)/30 bg-surface text-(--tone)'
}

const feet: Record<Appeareance, string> = {
	fill: `after:bottom-full after:bg-linear-to-t ${shadow}`,
	border: 'border-0 border-t bg-surface',
	simple: 'border-t border-(--tone)/30 bg-surface'
}

// box-content: the borders come on top of it. A row is one line of text and its padding
const height = 'box-content h-[calc(var(--head)+var(--rows)*(1lh+0.8rem)+var(--foot))] [--foot:2.5rem] [--head:2.5625rem] sm:[--head:3rem]'

/** A link, a button or a field of the row keeps its own click */
const isOnRow = ({ target, currentTarget }: MouseEvent) => (target as Element).closest('tr, a, button, label, input, select, textarea, [tabindex]') === currentTarget

export interface TableColumn<Row> {
	title: string
	/** Sorts the column, and is shown if there is no `render`. Without it, the column cannot be sorted */
	value?: (row: Row) => Value
	render?: (row: Row) => ReactNode
	/** Adds a button to keep the rows whose `value` contains a text */
	filter?: 'text'
}

export interface TableSort {
	title: string
	direction: 'ascending' | 'descending'
}

/** The text of each filter, by title of column. Empty: no filter */
export type TableFilters = Record<string, string>

export interface TableProps<Row> {
	columns: TableColumn<Row>[]
	data: Row[]
	defaultSort?: TableSort
	/** The current sort, with `onSortChange` */
	sort?: TableSort
	/** For data already sorted, by a database for example: Table keeps its order, and only asks for another sort. Go back to page 1 there */
	onSortChange?: (sort: TableSort) => void
	/** The current filters, with `onFiltersChange` */
	filters?: TableFilters
	/** For data already filtered, by a database for example: Table shows it all, and only asks for other filters, when the typing stops. Go back to page 1 there */
	onFiltersChange?: (filters: TableFilters) => void
	/** Start of the name of the filter buttons, before the title of the column */
	filterLabel?: string
	/** Splits the data into pages, unless there is `onPageChange`. Also sets the height, always the one of a full page: higher rows scroll */
	pageSize?: number
	/** The current page from 1, with `onPageChange` */
	page?: number
	/** The number of pages, with `onPageChange` */
	pageCount?: number
	/** For data that is already only one page: Table shows it all, and only asks for another page. Without `onSortChange` and `onFiltersChange`, only this page is sorted and filtered */
	onPageChange?: (page: number) => void
	/** Makes the rows clickable, and shows the last one clicked. The first column becomes a button for the keyboard: it cannot contain a link or a button */
	onRowClick?: (row: Row) => void
	/** A shortcut for the mouse, after two `onRowClick`: also give a button that does the same, for the keyboard */
	onRowDoubleClick?: (row: Row) => void
	striped?: boolean
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const Table = <Row extends { id: string | number }>({
	columns, data, onRowClick, onRowDoubleClick, striped = true, color = 'main', appearance = 'simple', className,
	defaultSort, sort: givenSort, onSortChange,
	filters: givenFilters = {}, onFiltersChange, filterLabel = 'Filter',
	pageSize, page: givenPage = 1, pageCount: givenPageCount = 1, onPageChange
}: TableProps<Row>) => {
	const [ownSort, setOwnSort] = useState(defaultSort)
	const [ownFilters, setOwnFilters] = useState<TableFilters>({})
	const [ownPage, setOwnPage] = useState(1)
	const [selected, setSelected] = useState<Row['id']>()

	const filters = onFiltersChange ? givenFilters : ownFilters
	// Without case nor accents
	const { contains } = Autocomplete.useFilter()
	const active = onFiltersChange ? [] : columns.filter(({ title }) => filters[title])
	const filtered = active.length ? data.filter(row => active.every(({ title, value }) => contains(value?.(row), filters[title]))) : data

	const sort = onSortChange ? givenSort : ownSort
	const value = !onSortChange && columns.find(({ title }) => title === sort?.title)?.value
	const order = sort?.direction === 'descending' ? -1 : 1
	const sorted = value ? [...filtered].sort((a, b) => order * compare(value(a), value(b))) : filtered

	const pageCount = onPageChange ? givenPageCount : Math.ceil(filtered.length / (pageSize ?? filtered.length)) || 1
	const page = onPageChange ? givenPage : Math.min(ownPage, pageCount)
	const rows = pageSize && !onPageChange ? sorted.slice((page - 1) * pageSize, page * pageSize) : sorted

	// Once the new rows are there: with onPageChange, they can come later than the click
	const scroller = useRef<HTMLDivElement>(null)
	useLayoutEffect(() => { scroller.current?.scrollTo({ top: 0 }) }, [page, sort?.title, sort?.direction, JSON.stringify(filters)])

	const setSort = onSortChange ?? setOwnSort
	const changeSort = (sort: TableSort) => {
		setSort(sort)
		setOwnPage(1)
	}

	const setFilters = onFiltersChange ?? setOwnFilters
	const changeFilter = (title: string, text: string) => {
		setFilters({ ...filters, [title]: text })
		setOwnPage(1)
	}

	const select = (row: Row) => {
		setSelected(row.id)
		onRowClick?.(row)
	}

	return <div ref={scroller} data-tone={color} style={{ '--rows': pageSize } as CSSProperties}
		className={twMerge('isolate flex flex-col overflow-auto rounded-(--radius-pizi)', boxes[appearance], appearance !== 'fill' && 'text-foreground', pageSize && height, className)}>
		<table className="w-full border-separate border-spacing-0 text-left">
			<thead>
				<tr>
					{columns.map(({ title, value, filter }) => {
						const direction = title === sort?.title ? sort.direction : undefined
						const name = value ? <button type="button" className="group flex cursor-pointer items-center gap-2 outline-offset-2 outline-current focus-visible:outline-2"
							onClick={() => changeSort({ title, direction: direction === 'ascending' ? 'descending' : 'ascending' })}>
							{title}
							<svg viewBox="0 0 24 24" aria-hidden className={twMerge('size-[0.8em] fill-none stroke-current stroke-2', !direction && 'opacity-0 group-hover:opacity-50', direction === 'descending' && 'rotate-180')}>
								<path d="M12 21V4M5 11l7-7 7 7"/>
							</svg>
						</button> : title
						// Without its own name, the column would also have the one of its filter, read with each cell
						return <th key={title} scope="col" aria-label={filter && title} aria-sort={direction} className={twMerge('sticky top-0 z-1 h-(--head) px-[0.6rem] py-1.5 text-lg font-light whitespace-nowrap sm:text-[1.4rem]', heads[appearance])}>
							{filter ? <div className="flex items-center gap-1">
								{name}
								<ColumnFilter label={`${filterLabel} ${title}`} value={filters[title]} onChange={text => changeFilter(title, text)} color={color}/>
							</div> : name}
						</th>
					})}
				</tr>
			</thead>
			<tbody>
				{rows.map(row => <tr key={row.id} className={twMerge(onRowClick && 'cursor-pointer transition-colors', row.id === selected
						? appearance === 'fill' ? 'bg-(--on-tone) text-(--tone) [--inner-tone:var(--tone)] [--on-inner-tone:var(--on-tone)]' : filled
						: [striped && 'even:bg-current/10', onRowClick && 'hover:bg-current/15 active:bg-current/30'])}
					onClick={onRowClick && (event => isOnRow(event) && select(row))}
					onDoubleClick={onRowDoubleClick && (event => isOnRow(event) && onRowDoubleClick(row))}>
					{columns.map(({ title, value, render }, index) => {
						const content = render ? render(row) : value?.(row)
						return <td key={title} className="px-[0.6rem] py-[0.4rem]">
							{onRowClick && index === 0 ? <button type="button" aria-current={row.id === selected} className="cursor-pointer text-left outline-offset-2 outline-current focus-visible:outline-2" onClick={() => select(row)} onDoubleClick={() => onRowDoubleClick?.(row)}>{content}</button> : content}
						</td>
					})}
				</tr>)}
			</tbody>
		</table>
		{/* page > 1: a way back from a page that no longer exists */}
		{(pageCount > 1 || page > 1) && <Pagination page={page} pageCount={pageCount} onPageChange={onPageChange ?? setOwnPage} color={color} appearance={appearance} className={twMerge('sticky bottom-0 left-0 z-1 mt-auto h-(--foot) shrink-0 rounded-none', feet[appearance])}/>}
	</div>
}
