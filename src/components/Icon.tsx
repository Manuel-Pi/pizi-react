import { isValidElement, type ReactElement } from 'react'
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'

/** An icon imported from pizi-react or Font Awesome (`faCog`), or any element */
export type IconType = IconDefinition | ReactElement

export const Icon = ({ icon }: { icon: IconType }) => {
	if(isValidElement(icon)) return icon
	const [width, height, , , path] = icon.icon
	return <svg viewBox={`0 0 ${width} ${height}`} aria-hidden className="fill-current"><path d={[path].flat().join(' ')}/></svg>
}
