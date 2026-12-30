import type { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'

const appearances: Record<Appeareance, string> = {
	fill: 'border-(--tone) bg-(--tone) text-(--on-tone)',
	border: 'border-(--tone) text-(--tone)',
	simple: 'border-transparent bg-(--tone)/15 text-(--tone)'
}

export interface BadgeProps {
	children: ReactNode
	/** By default, the one that stands out on its container */
	color?: Color
	appearance?: Appeareance
	className?: string
}

/** A status or a number */
export const Badge = ({ children, color, appearance = 'simple', className }: BadgeProps) =>
	<span data-tone={color ?? 'auto'} className={twMerge('inline-flex items-center gap-[0.4em] rounded-full border px-[0.6em] text-sm whitespace-nowrap', appearances[appearance], className)}>{children}</span>
