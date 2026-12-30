import type { ReactNode } from 'react'
import { Accordion as Base } from '@base-ui/react/accordion'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'

export interface AccordionProps extends Omit<Base.Root.Props<string>, 'className' | 'color' | 'orientation'> {
	children: ReactNode
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const Accordion = ({ color = 'main', appearance = 'simple', className, ...props }: AccordionProps) =>
	<Base.Root data-tone={color} data-appearance={appearance} className={twMerge('group/accordion flex flex-col', appearance === 'simple' ? 'divide-y divide-(--tone)/30' : 'gap-2', className)} {...props}/>

export interface AccordionItemProps {
	title: ReactNode
	children: ReactNode
	/** Needed to open it from Accordion, with `defaultValue` or `value` */
	value?: string
	disabled?: boolean
}

export const AccordionItem = ({ title, children, ...props }: AccordionItemProps) =>
	<Base.Item {...props}>
		<Base.Header className="m-0 [font-size:inherit]">
			<Base.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-(--radius-pizi) border-3 border-transparent px-[0.8em] py-[0.3em] text-left leading-normal tracking-[0.02em] text-(--tone) outline-offset-2 outline-(--tone) transition-[filter] group-data-[appearance=border]/accordion:border-(--tone) group-data-[appearance=fill]/accordion:bg-(--tone) group-data-[appearance=fill]/accordion:text-(--on-tone) focus-visible:outline-2 not-data-disabled:hover:brightness-115 data-disabled:cursor-not-allowed data-disabled:opacity-50">
				{title}
				<svg viewBox="0 0 24 24" aria-hidden className="size-[1.2em] shrink-0 stroke-current stroke-2 transition-transform duration-300 group-data-panel-open:rotate-180 motion-reduce:transition-none">
					<path d="M4 12h16"/>
					<path d="M12 4v16" className="origin-center transition-transform duration-300 group-data-panel-open:rotate-90 motion-reduce:transition-none"/>
				</svg>
			</Base.Trigger>
		</Base.Header>
		<Base.Panel className="h-(--accordion-panel-height) overflow-hidden text-foreground transition-[height] duration-300 data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
			<div className="px-4 py-3">{children}</div>
		</Base.Panel>
	</Base.Item>
