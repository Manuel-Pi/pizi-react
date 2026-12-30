import type { ReactElement, ReactNode } from 'react'
import { Menu as Base } from '@base-ui/react/menu'
import { Link } from 'react-router'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'
import { popup, popupItem } from '../../../utils/styles'
import { Icon, type IconType } from '../../Icon'

export interface MenuProps {
	/** Button that opens the menu */
	trigger: ReactElement
	/** Some MenuItem */
	children: ReactNode
	/** Color of the icons */
	color?: Color
	className?: string
}

/** Actions that open under a button. For the pages of an app, see MenuApp */
export const Menu = ({ trigger, children, color = 'main', className }: MenuProps) =>
	<Base.Root>
		<Base.Trigger render={trigger}/>
		<Base.Portal>
			<Base.Positioner sideOffset={4} align="start" className="z-3000 outline-none">
				<Base.Popup data-tone={color} className={twMerge('min-w-40 overflow-auto', popup, className)}>{children}</Base.Popup>
			</Base.Positioner>
		</Base.Portal>
	</Base.Root>

export interface MenuItemProps {
	children: ReactNode
	icon?: IconType
	/** To go to a page of the app, instead of `onClick` */
	to?: string
	onClick?: () => void
	/** `error` for an action like delete */
	color?: Color
	disabled?: boolean
}

export const MenuItem = ({ children, icon, to, onClick, color, disabled }: MenuItemProps) => {
	const props = {
		'data-tone': color,
		className: twMerge('flex items-center gap-2 py-1 text-foreground no-underline data-disabled:cursor-not-allowed data-disabled:opacity-50', popupItem, color && 'text-(--tone)'),
		children: <>{icon && <span className="text-(--tone)"><Icon icon={icon}/></span>}{children}</>
	}
	return to && !disabled ? <Base.LinkItem closeOnClick render={<Link to={to}/>} {...props}/> : <Base.Item onClick={onClick} disabled={disabled} {...props}/>
}
