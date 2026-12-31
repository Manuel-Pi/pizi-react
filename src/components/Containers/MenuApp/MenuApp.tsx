import { useEffect, useState, type ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { faUser } from '@fortawesome/free-solid-svg-icons/faUser'
import { Link, NavLink, useLocation } from 'react-router'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { filled } from '../../../utils/styles'
import { CrossIcon } from '../../CrossIcon'
import { Icon, type IconType } from '../../Icon'
import { Button } from '../../Controls/Button/Button'

const bars: Record<Appeareance, string> = {
	fill: `shadow-[0_0_6px_2px_rgb(0_0_0/0.25)] ${filled}`,
	border: 'border-b border-(--tone) bg-surface text-(--tone)',
	simple: 'border-b border-(--tone)/30 bg-surface text-(--tone)'
}

const barsIcon = <svg viewBox="0 0 24 24" aria-hidden className="stroke-current stroke-3"><path d="M2 4h20M2 12h20M2 20h20"/></svg>

export interface MenuAppLink {
	to: string
	title: string
	icon?: IconType
}

export interface MenuAppProps {
	links: MenuAppLink[]
	/** The page, shown in a `<main>`: `<Outlet/>` for example */
	children: ReactNode
	/** A link to the homepage: give it a name for screen readers, with `alt` or `aria-label` */
	logo?: ReactNode
	/** The name of the app, next to the logo and in the same link */
	title?: ReactNode
	/** On the right, next to the menu. Cut when it is too long for the bar */
	user?: ReactNode
	/** Your own buttons in the bar, before the user. They stay mounted when the menu opens */
	actions?: ReactNode
	/** Shown above and below the links, in the open menu */
	menuTop?: ReactNode
	menuBottom?: ReactNode
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const MenuApp = ({ links, children, logo, title, user, actions, menuTop, menuBottom, color = 'main', appearance = 'simple', className }: MenuAppProps) => {
	const [open, setOpen] = useState(false)
	const { key } = useLocation()
	// Once the new page is there, whatever the link: a link of the menu, of menuTop, or the back button
	useEffect(() => setOpen(false), [key])

	// Not modal: the bar stays usable, and the page is inert instead
	return <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
		<div className={twMerge('flex min-h-dvh flex-col', className)}>
			<header data-tone={color} className={twMerge('sticky top-0 z-2001 flex h-12 shrink-0 items-center gap-3 px-2', bars[appearance])}>
				{(logo || title) && <Link to="/" className="flex shrink-0 items-center gap-2 rounded-(--radius-pizi) text-xl text-inherit no-underline outline-current focus-visible:outline-2">{logo}{title}</Link>}
				<div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
					{actions}
					{user && <span className="flex min-w-0 items-center gap-2 text-lg [&>svg]:size-6 [&>svg]:shrink-0"><Icon icon={faUser}/><span className="truncate">{user}</span></span>}
					<Dialog.Trigger render={<Button appearance="simple" className="[&_svg]:size-7" icon={open ? <CrossIcon/> : barsIcon} aria-label="Menu"/>}/>
				</div>
			</header>
			<main inert={open} className="grow">{children}</main>
		</div>
		<Dialog.Portal>
			<Dialog.Popup data-tone={color} className={twMerge(
				'fixed inset-x-0 top-12 bottom-0 z-2000 flex flex-col items-center justify-between overflow-y-auto overscroll-contain p-4 outline-none',
				'transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none',
				appearance === 'fill' ? filled : 'bg-surface text-(--tone)')}>
				<Dialog.Title className="sr-only">Menu</Dialog.Title>
				{menuTop}
				{/* The links get smaller, then scroll: menuTop and menuBottom stay visible */}
				<nav aria-label="Menu" className="grid min-h-28 w-full max-w-100 auto-rows-[minmax(7rem,12.5rem)] grid-cols-2 overflow-y-auto">
					{links.map(({ to, title, icon }) => <NavLink key={to} to={to} className="flex flex-col last:odd:col-span-2 last:odd:w-1/2 last:odd:justify-self-center items-center justify-center gap-1 rounded-(--radius-pizi) text-center text-[1.4em] text-inherit no-underline -outline-offset-4 outline-current focus-visible:outline-2 aria-[current=page]:bg-current/10 [&.pending]:animate-pulse [&>svg]:size-[2.2em] [&>svg]:transition-transform hover:[&>svg]:scale-115">
						{icon && <Icon icon={icon}/>}
						{title}
					</NavLink>)}
				</nav>
				{menuBottom}
			</Dialog.Popup>
		</Dialog.Portal>
	</Dialog.Root>
}
