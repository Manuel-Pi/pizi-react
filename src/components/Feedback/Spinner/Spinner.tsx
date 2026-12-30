import type { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Color, Size } from '../../../utils/PiziComponent/PiziComponent'
import { sizes } from '../../../utils/styles'
import { Icon, type IconType } from '../../Icon'

const circle = <svg viewBox="0 0 24 24" className="fill-none stroke-current stroke-3"><circle cx="12" cy="12" r="9" className="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg>

export interface SpinnerProps {
	label?: ReactNode
	/** By default, a circle */
	icon?: IconType
	color?: Color
	size?: Size
	className?: string
}

export const Spinner = ({ label, icon = circle, color = 'main', size = 'medium', className }: SpinnerProps) =>
	<div role="status" data-tone={color} className={twMerge('flex flex-col items-center justify-center gap-1 font-light text-(--tone)', sizes[size], className)}>
		<span aria-hidden className="size-[1.4em] animate-spin motion-reduce:animate-pulse [&>svg]:size-full"><Icon icon={icon}/></span>
		{label ?? <span className="sr-only">Loading</span>}
	</div>
