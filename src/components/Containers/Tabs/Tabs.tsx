import { Children, isValidElement, type ReactNode } from 'react'
import { Tabs as Base } from '@base-ui/react/tabs'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { filled } from '../../../utils/styles'

const tabs: Record<Appeareance, string> = {
	// The two pseudo-elements round the corners between the current tab and its panel
	fill: `bg-(--tone)/15 text-(--tone) data-active:bg-(--tone) data-active:text-(--on-tone)
		before:absolute before:size-3 before:bg-[radial-gradient(circle_at_0_0,transparent_0.75rem,var(--tone)_0.78rem)] not-data-active:before:hidden first:before:hidden
		after:absolute after:size-3 not-data-active:after:hidden`,
	border: 'border-3 border-transparent text-(--tone) not-data-active:opacity-85 data-active:border-(--tone)',
	simple: 'border-transparent text-(--tone) not-data-active:opacity-85 data-active:border-(--tone)'
}

const panels: Record<Appeareance, string> = {
	fill: `rounded-b-(--radius-pizi) rounded-tr-(--radius-pizi) ${filled}`,
	border: 'rounded-b-(--radius-pizi) rounded-tr-(--radius-pizi) border-3 border-(--tone) text-foreground',
	simple: 'border-(--tone)/30 text-foreground'
}

/** What depends on the side of the tabs: on top, or on the left */
const sides = {
	horizontal: {
		root: '',
		list: 'overflow-x-auto',
		tab: {
			fill: 'mr-px rounded-t-(--radius-pizi) before:bottom-0 before:-left-3 after:-right-3 after:bottom-0 after:bg-[radial-gradient(circle_at_100%_0,transparent_0.75rem,var(--tone)_0.78rem)]',
			border: 'rounded-t-(--radius-pizi) border-b-(--tone) data-active:border-b-surface',
			simple: 'border-b-3'
		},
		panel: { fill: '', border: '-mt-[3px]', simple: 'border-t' }
	},
	vertical: {
		root: 'flex',
		// The bottom padding keeps the last tab above the round corner of a short panel
		list: 'flex-col pb-6',
		tab: {
			fill: 'mb-px rounded-l-(--radius-pizi) text-left before:-top-3 before:right-0 after:right-0 after:-bottom-3 after:bg-[radial-gradient(circle_at_0_100%,transparent_0.75rem,var(--tone)_0.78rem)]',
			border: 'rounded-l-(--radius-pizi) border-r-(--tone) text-left data-active:border-r-surface',
			simple: 'border-r-3 text-left'
		},
		panel: { fill: 'min-w-0 flex-1', border: '-ml-[3px] min-w-0 flex-1', simple: 'min-w-0 flex-1 border-l' }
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

export const Tabs = ({ children, color = 'main', appearance = 'fill', orientation = 'horizontal', className, ...props }: TabsProps) => {
	const side = sides[orientation]
	const items = Children.toArray(children).map((child, index) => {
		if(!isValidElement<TabProps>(child) || child.type !== Tab) throw new Error('Tabs only accepts Tab children')
		return { value: index, ...child.props }
	})

	return <Base.Root data-tone={color} orientation={orientation} className={twMerge('font-light', side.root, className)} {...props}>
		<Base.List activateOnFocus className={twMerge('relative z-1 flex', side.list)}>
			{items.map(({ title, value, disabled }) => <Base.Tab key={value} value={value} disabled={disabled}
				className={twMerge('relative shrink-0 cursor-pointer px-[0.8em] py-[0.35em] tracking-[0.02em] -outline-offset-4 outline-current focus-visible:outline-2 data-disabled:cursor-not-allowed data-disabled:opacity-50', tabs[appearance], side.tab[appearance])}>
				{title}
			</Base.Tab>)}
		</Base.List>
		{items.map(({ value, children }) => <Base.Panel key={value} value={value} 
			className={twMerge('px-4 py-3 -outline-offset-4 outline-current focus-visible:outline-2 data-ending-style:hidden', panels[appearance], side.panel[appearance])}>
			{children}
		</Base.Panel>)}
	</Base.Root>
}
