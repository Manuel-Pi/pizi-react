import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { Link, type LinkProps } from 'react-router'
import { twMerge } from 'tailwind-merge'
import { Icon } from '../../Icon'

/** The way out of a page, above its title. It opens the parent page, not the last one seen: that one can be in another site */
export const BackLink = ({ className, children, ...props }: LinkProps) =>
	<Link className={twMerge('inline-flex items-center gap-[0.4em] self-start rounded-(--radius-pizi) outline-offset-2 outline-current focus-visible:outline-2', className)} {...props}>
		<Icon icon={faArrowLeft}/>
		{children}
	</Link>
