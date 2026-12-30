import { twMerge } from 'tailwind-merge'
import type { Color, Size } from '../../../utils/PiziComponent/PiziComponent'
import { sizes } from '../../../utils/styles'

export interface AvatarProps {
	/** Read by screen readers. Its initials are shown without a picture */
	name: string
	/** Address of the picture */
	src?: string
	/** By default, the one that stands out on its container */
	color?: Color
	size?: Size
	className?: string
}

export const Avatar = ({ name, src, color, size = 'medium', className }: AvatarProps) => {
	const [first, ...others] = name.trim().split(/\s+/)
	return <span role="img" aria-label={name} data-tone={color ?? 'auto'}
		className={twMerge('relative inline-flex size-[2.4em] shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--tone)/15 text-(--tone) uppercase', sizes[size], className)}>
		<span aria-hidden>{first.charAt(0)}{others.at(-1)?.charAt(0)}</span>
		{/* On top of the initials: they stay visible while it loads, or if it does not. Not an <img>, which shows an icon when it is broken */}
		{src && <span className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${JSON.stringify(src)})` }}/>}
	</span>
}
