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
	fill: `shadow-md ${filled}`,
	border: 'border-b-3 border-(--tone) bg-surface text-(--tone)',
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
	user?: ReactNode
	/** Shown above and below the links, in the open menu */
	menuTop?: ReactNode
	menuBottom?: ReactNode
	/** Name of the cross, for screen readers */
	closeLabel?: string
	color?: Color
	appearance?: Appeareance
	className?: string
}

export const MenuApp = ({ links, children, logo, user, menuTop, menuBottom, closeLabel = 'Close', color = 'main', appearance = 'fill', className }: MenuAppProps) => {
	const [open, setOpen] = useState(false)
	const { key } = useLocation()
	// Once the new page is there, whatever the link: a link of the menu, of menuTop, or the back button
	useEffect(() => setOpen(false), [key])

	const bar = (button: ReactNode) => <div className="flex h-12 shrink-0 items-center gap-5 px-2">
		{logo && <Link to="/" className="m-0 flex rounded-(--radius-pizi) text-inherit outline-current focus-visible:outline-2">{logo}</Link>}
		{user && <span className="flex min-w-0 items-center gap-2 text-lg [&>svg]:size-6 [&>svg]:shrink-0"><Icon icon={faUser}/><span className="truncate">{user}</span></span>}
		{button}
	</div>
	const buttonClass = 'ml-auto text-inherit outline-current [&_svg]:size-7'

	return <Dialog.Root open={open} onOpenChange={setOpen}>
		<div className={twMerge('isolate flex min-h-dvh flex-col', className)}>
			<header data-tone={color} className={twMerge('sticky top-0 z-1 font-light', bars[appearance])}>
				{bar(<Dialog.Trigger render={<Button appearance="simple" className={buttonClass} icon={barsIcon} aria-label="Menu"/>}/>)}
			</header>
			<main className="grow">{children}</main>
		</div>
		<Dialog.Portal>
			<Dialog.Popup data-tone={color} className={twMerge(
				'fixed inset-0 z-2000 flex flex-col overflow-y-auto font-light outline-none',
				'transition duration-200 data-ending-style:translate-x-full data-ending-style:opacity-0 data-starting-style:translate-x-full data-starting-style:opacity-0 motion-reduce:transition-none',
				appearance === 'fill' ? filled : 'bg-surface text-(--tone)')}>
				<Dialog.Title className="sr-only">Menu</Dialog.Title>
				{bar(<Dialog.Close render={<Button appearance="simple" className={buttonClass} icon={<CrossIcon/>} aria-label={closeLabel}/>}/>)}
				<div className="flex grow flex-col items-center justify-between border-t border-current/20 p-4">
					{menuTop}
					<nav aria-label="Menu" className="flex w-full max-w-125 flex-wrap justify-center">
						{links.map(({ to, title, icon }) => <NavLink key={to} to={to} className="m-0 flex h-50 w-1/2 max-w-50 flex-col items-center justify-center gap-1 rounded-(--radius-pizi) text-center text-[1.4em] text-inherit no-underline -outline-offset-4 outline-current focus-visible:outline-2 aria-[current=page]:bg-current/10 [&.pending]:animate-pulse [&>svg]:size-[2.2em] [&>svg]:transition-transform hover:[&>svg]:scale-115">
							{icon && <Icon icon={icon}/>}
							{title}
						</NavLink>)}
					</nav>
					{menuBottom}
				</div>
			</Dialog.Popup>
		</Dialog.Portal>
	</Dialog.Root>
}
