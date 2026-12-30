import { Children, isValidElement, type ReactNode } from 'react'
import { Tabs as Base } from '@base-ui/react/tabs'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { filled } from '../../../utils/styles'

/** Two pseudo-elements round the corners between the current tab and its panel. --corner: their colors, from the center of the curve */
const corners = `before:absolute before:bg-[radial-gradient(circle_at_0_0,var(--corner))] not-data-active:before:hidden first:before:hidden
	after:absolute not-data-active:after:hidden`

const tabs: Record<Appeareance, string> = {
	fill: `bg-(--tone)/15 text-(--tone) data-active:bg-(--tone) data-active:text-(--on-tone)
		${corners} before:size-3 after:size-3 [--corner:transparent_12px,var(--tone)_12.5px]`,
	// The corners also cover the 3px borders that they replace
	border: `border-3 border-transparent text-(--tone) not-data-active:opacity-85 data-active:z-1 data-active:border-(--tone) data-active:bg-surface
		${corners} before:size-[15px] after:size-[15px] [--corner:transparent_11.75px,var(--tone)_12.25px,var(--tone)_14.75px,var(--color-surface)_15.25px]`,
	simple: 'border-transparent text-(--tone) not-data-active:opacity-85 data-active:border-(--tone)'
}

const panels: Record<Appeareance, string> = {
	// Behind the top left corner, the color of the first tab
	fill: `relative rounded-(--radius-pizi) before:absolute before:top-0 before:left-0 before:-z-1 before:size-(--radius-pizi) before:bg-(--tone)/15 ${filled}`,
	border: 'rounded-(--radius-pizi) border-3 border-(--tone) text-foreground',
	simple: 'border-(--tone)/30 text-foreground'
}

const top = 'rounded-t-(--radius-pizi) before:right-full before:bottom-0 after:bottom-0 after:left-full after:bg-[radial-gradient(circle_at_100%_0,var(--corner))]'
const left = 'rounded-l-(--radius-pizi) py-[0.95em] text-left before:right-0 before:bottom-full after:top-full after:right-0 after:bg-[radial-gradient(circle_at_0_100%,var(--corner))]'

/** What depends on the side of the tabs. With borders, the current tab covers the 3px border of the panel */
const sides = {
	horizontal: {
		root: '',
		list: 'overflow-x-auto',
		tab: {
			fill: `mr-px ${top}`,
			border: `border-b-0 pb-[calc(0.35em+3px)] ${top}`,
			simple: 'border-b-3'
		},
		panel: { fill: '', border: '-mt-[3px]', simple: 'border-t' }
	},
	vertical: {
		root: 'grid grid-cols-[auto_minmax(0,1fr)]',
		// The bottom padding keeps the last tab above the round corner of a short panel
		list: 'flex-col pb-6',
		tab: {
			fill: `mb-px ${left}`,
			border: `border-r-0 pr-[calc(0.8em+3px)] ${left}`,
			simple: 'border-r-3 text-left'
		},
		panel: { fill: '', border: '-ml-[3px]', simple: 'border-l' }
	}
}

export interface TabProps {
	title: ReactNode
	children: ReactNode
	/** Its position by default: set it if some tabs are conditional */
	value?: string | number
	disabled?: boolean
}

/** Only describes a tab: Tabs draws it */
export const Tab = (_: TabProps) => null

export interface TabsProps extends Pick<Base.Root.Props, 'value' | 'defaultValue' | 'onValueChange' | 'orientation'> {
	children: ReactNode
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const Tabs = ({ children, color = 'main', appearance = 'simple', orientation = 'horizontal', className, ...props }: TabsProps) => {
	const side = sides[orientation]
	const items = Children.toArray(children).map((child, index) => {
		if(!isValidElement<TabProps>(child) || child.type !== Tab) throw new Error('Tabs only accepts Tab children')
		return { value: index, ...child.props }
	})

	return <Base.Root data-tone={color} orientation={orientation} className={twMerge('isolate font-light', side.root, className)} {...props}>
		<Base.List activateOnFocus className={twMerge('relative z-1 flex', side.list)}>
			{items.map(({ title, value, disabled }) => <Base.Tab key={value} value={value} disabled={disabled}
				className={twMerge('relative shrink-0 cursor-pointer px-[0.8em] py-[0.35em] tracking-[0.02em] -outline-offset-4 outline-current focus-visible:outline-2 data-disabled:cursor-not-allowed data-disabled:opacity-50', tabs[appearance], side.tab[appearance])}>
				{title}
			</Base.Tab>)}
		</Base.List>
		{items.map(({ value, children }, index) => <Base.Panel key={value} value={value} 
			className={twMerge('px-4 py-3 -outline-offset-4 outline-current focus-visible:outline-2 data-ending-style:hidden', panels[appearance], side.panel[appearance], index === 0 && 'rounded-tl-none')}>
			{children}
		</Base.Panel>)}
	</Base.Root>
}
