import { faBug } from '@fortawesome/free-solid-svg-icons/faBug'
import { faGhost } from '@fortawesome/free-solid-svg-icons/faGhost'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'
import { Icon } from '../../Icon'

export interface ErrorScreenProps {
	title?: string
	/** Shown when the page does not exist */
	notFoundMessage?: string
	/** Shown for any other error */
	errorMessage?: string
	homeLabel?: string
	color?: Color
	className?: string
}

/** For the errors of a route: `export { ErrorScreen as ErrorBoundary } from 'pizi-react'` */
export const ErrorScreen = ({
	title = 'Oops!',
	notFoundMessage = 'The page you are looking for does not seem to exist!',
	errorMessage = 'Sorry, something unexpected occurred!',
	homeLabel = 'Back to homepage',
	color = 'main',
	className
}: ErrorScreenProps) => {
	const error = useRouteError()
	const notFound = isRouteErrorResponse(error) && error.status === 404

	return <div data-tone={color} className={twMerge('flex flex-col items-center gap-6 px-4 py-10 text-center font-light', className)}>
		<h1 className="m-0 text-(--tone)">{title}</h1>
		<p className="m-0 text-center text-[1.4em]">{notFound ? notFoundMessage : errorMessage}</p>
		<span className="size-24 animate-breathe text-(--tone) [&>svg]:size-full [&>svg]:animate-tada"><Icon icon={notFound ? faGhost : faBug}/></span>
		<Link to="/" className="mt-4 rounded-(--radius-pizi) border-3 border-teritary px-[0.8em] py-[0.35em] text-foreground no-underline outline-offset-2 outline-(--tone) hover:brightness-115 focus-visible:outline-2">{homeLabel}</Link>
	</div>
}
