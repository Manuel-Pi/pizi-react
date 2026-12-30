import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { boxes } from '../../../utils/styles'
import { Button } from '../Button/Button'

export interface PaginationProps {
	/** From 1 */
	page: number
	pageCount: number
	onPageChange: (page: number) => void
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const Pagination = ({ page, pageCount, onPageChange, color = 'main', appearance = 'fill', className }: PaginationProps) => {
	const last = Math.max(pageCount, 1)
	const steps = [
		{ target: 1, path: 'M11 5l-7 7 7 7M19 5l-7 7 7 7' },
		{ target: Math.max(Math.min(page - 1, last), 1), path: 'M15 5l-7 7 7 7' },
		{ target: Math.min(page + 1, last), path: 'M9 5l7 7-7 7' },
		{ target: last, path: 'M5 5l7 7-7 7M13 5l7 7-7 7' }
	].map(({ target, path }) => <Button key={path} appearance="simple" className="text-inherit outline-current" aria-label={`Page ${target}`}
		// Keeps the focus on the button when it reaches the first or the last page
		disabled={target === page} focusableWhenDisabled onClick={() => onPageChange(target)}
		icon={<svg viewBox="0 0 24 24" aria-hidden className="fill-none stroke-current stroke-2"><path d={path}/></svg>}/>)

	return <nav data-tone={color} aria-label="Pagination" className={twMerge('flex items-center justify-center gap-2 rounded-(--radius-pizi) p-1', boxes[appearance], className)}>
		{steps.slice(0, 2)}
		<span aria-live="polite" className="min-w-20 text-center text-xl font-bold tracking-widest">{`${page}/${last}`}</span>
		{steps.slice(2)}
	</nav>
}
