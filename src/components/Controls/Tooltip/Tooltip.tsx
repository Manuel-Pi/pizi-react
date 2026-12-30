import type { ReactElement, ReactNode } from 'react'
import { Tooltip as Base } from '@base-ui/react/tooltip'

export interface TooltipProps {
	text: ReactNode
	/** What it explains: a Button with only an icon for example. It still needs its `aria-label` */
	children: ReactElement
}

/** Shown on hover and on focus. Never on a touch screen, so only for something that is not essential */
export const Tooltip = ({ text, children }: TooltipProps) =>
	<Base.Root>
		<Base.Trigger render={children}/>
		<Base.Portal>
			<Base.Positioner sideOffset={6} className="z-3000">
				<Base.Popup className="max-w-72 origin-(--transform-origin) rounded-[0.4em] bg-foreground px-2 py-1 text-sm text-surface shadow-lg transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">{text}</Base.Popup>
			</Base.Positioner>
		</Base.Portal>
	</Base.Root>
