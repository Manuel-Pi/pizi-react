import { isValidElement, type ReactElement, type ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { twMerge } from 'tailwind-merge'
import type { Color, Size } from '../../../utils/PiziComponent/PiziComponent'
import { sizes } from '../../../utils/styles'

const circle = <svg viewBox="0 0 24 24" className="fill-none stroke-current stroke-3"><circle cx="12" cy="12" r="9" className="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg>

const draw = ({ icon: [width, height, , , path] }: IconDefinition) =>
	<svg viewBox={`0 0 ${width} ${height}`} className="fill-current"><path d={[path].flat().join(' ')}/></svg>

export interface SpinnerProps {
	label?: ReactNode
	/** An icon imported from pizi-react or Font Awesome (`faCog`), or any element. By default, a circle */
	icon?: IconDefinition | ReactElement
	color?: Color
	size?: Size
	className?: string
}

export const Spinner = ({ label, icon, color = 'main', size = 'medium', className }: SpinnerProps) =>
	<div role="status" data-tone={color} className={twMerge('flex flex-col items-center justify-center gap-1 font-light text-(--tone)', sizes[size], className)}>
		<span aria-hidden className="size-[1.4em] animate-spin motion-reduce:animate-pulse [&>svg]:size-full">
			{!icon ? circle : isValidElement(icon) ? icon : draw(icon)}
		</span>
		{label ?? <span className="sr-only">Loading</span>}
	</div>
