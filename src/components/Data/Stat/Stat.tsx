import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'
import { Icon, type IconType } from '../../Icon'

export interface StatProps {
	value: ReactNode
	label: string
	icon?: IconType
	/** The page that tells more: the whole tile becomes a link */
	to?: string
	color?: Color
	className?: string
}

/** A big number. Put several ones in a grid */
export const Stat = ({ value, label, icon, to, color = 'main', className }: StatProps) => {
	const content = <>
		<span className="flex items-center justify-between gap-4 text-5xl font-extralight">
			{value}
			{icon && <Icon icon={icon} className="size-7 text-(--tone)"/>}
		</span>
		<span className="text-sm text-muted">{label}</span>
	</>
	const box = twMerge('flex flex-col gap-1 rounded-(--radius-pizi) border border-(--tone)/30 bg-(--tone)/5 p-4 text-foreground', className)
	return to
		? <Link to={to} data-tone={color} className={twMerge('no-underline outline-offset-2 outline-(--tone) transition-colors hover:border-(--tone) hover:bg-(--tone)/15 hover:text-foreground focus-visible:outline-2', box)}>{content}</Link>
		: <div data-tone={color} className={box}>{content}</div>
}
