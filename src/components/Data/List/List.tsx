import { createContext, use, type ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'
import { Icon, type IconType } from '../../Icon'

const ListIcon = createContext<IconType | string | undefined>(undefined)

export interface ListProps {
	children: ReactNode
	/** Numbers instead of bullets */
	numbered?: boolean
	/** Instead of the bullets: an icon, or a sign like "→" */
	icon?: IconType | string
	/** Color of the bullets, numbers or icons. By default, the one that stands out on its container */
	color?: Color
	className?: string
}

export const List = ({ children, numbered, icon, color, className }: ListProps) => {
	const Tag = numbered ? 'ol' : 'ul'
	// Without the role, Safari no longer says it is a list when it has no bullets
	return <Tag role="list" data-tone={color ?? 'auto'} className={twMerge('marker:text-(--tone)', className)}><ListIcon value={icon}>{children}</ListIcon></Tag>
}

export interface ListItemProps {
	children: ReactNode
	/** By default, the ones of the List */
	icon?: IconType | string
	color?: Color
}

export const ListItem = ({ children, icon = use(ListIcon), color }: ListItemProps) =>
	<li data-tone={color} className={icon && 'relative list-none'}>
		{icon && <span aria-hidden className="absolute right-full mr-[0.5em] flex h-lh items-center text-(--tone)">{typeof icon === 'string' ? icon : <Icon icon={icon}/>}</span>}
		{children}
	</li>
