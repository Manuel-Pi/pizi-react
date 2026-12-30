import { isValidElement, type ReactElement } from 'react'
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { twMerge } from 'tailwind-merge'

/** An icon imported from pizi-react or Font Awesome (`faCog`), or any element */
export type IconType = IconDefinition | ReactElement

export interface IconProps {
	icon: IconType
	/** For an icon of Font Awesome: an element keeps its own classes */
	className?: string
}

/** As big as the text, and of its color */
export const Icon = ({ icon, className }: IconProps) => {
	if(isValidElement(icon)) return icon
	const [width, height, , , path] = icon.icon
	return <svg viewBox={`0 0 ${width} ${height}`} aria-hidden className={twMerge('size-[1em] shrink-0 fill-current', className)}><path d={[path].flat().join(' ')}/></svg>
}
