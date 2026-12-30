import type { ComponentProps, ReactNode } from 'react'
import { Button as Base } from '@base-ui/react/button'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color, Size } from '../../../utils/PiziComponent/PiziComponent'
import { sizes } from '../../../utils/styles'
import { Icon, type IconType } from '../../Icon'

const appearances: Record<Appeareance, string> = {
	fill: 'border-(--tone) bg-(--tone) text-(--on-tone)',
	border: 'border-(--tone) bg-transparent text-(--tone)',
	simple: 'border-transparent bg-transparent text-(--tone)'
}

export type ButtonProps = Omit<ComponentProps<typeof Base>, 'className' | 'color' | 'children'> & {
	/** By default, the one that stands out on its container */
	color?: Color
	appearance?: Appeareance
	size?: Size
	className?: string
} & (
	| { children: ReactNode, icon?: IconType }
	/** Round button with only an icon: it needs a name for screen readers */
	| { icon: IconType, 'aria-label': string, children?: never }
)

/** Only one `fill` per page, form or modal: its main action. The others are `border`, or `simple` to cancel or in a list */
export const Button = ({ color, appearance = 'fill', size = 'medium', icon, className, children, ...props }: ButtonProps) =>
	<Base data-tone={color ?? 'auto'}
		className={twMerge(
			'inline-flex cursor-pointer items-center justify-center gap-[0.4em] rounded-(--radius-pizi) border px-[0.6em] py-[0.3em] leading-normal tracking-[0.02em]',
			'outline-offset-2 outline-(--tone) transition-[filter] focus-visible:outline-2 not-data-disabled:hover:brightness-115 not-data-disabled:active:brightness-60',
			'data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:size-[1em]',
			appearances[appearance],
			sizes[size],
			!children && 'rounded-full p-[0.3em] [&_svg]:size-[1.2em]',
			className
		)}
		{...props}>
		{icon && <Icon icon={icon}/>}
		{children}
	</Base>
