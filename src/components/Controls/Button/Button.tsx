import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { Button as Base } from '@base-ui/react/button'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color, Size } from '../../../utils/PiziComponent/PiziComponent'

const appearances: Record<Appeareance, string> = {
	fill: 'border-(--tone) bg-(--tone) text-(--on-tone)',
	border: 'border-(--tone) bg-transparent text-(--tone)',
	simple: 'border-transparent bg-transparent text-(--tone)'
}

const sizes: Record<Size, string> = {
	small: 'text-[0.8rem]',
	medium: 'text-base',
	large: 'text-2xl'
}

export type ButtonProps = Omit<ComponentProps<typeof Base>, 'className' | 'color' | 'children'> & {
	color?: Color
	appearance?: Appeareance
	size?: Size
	className?: string
} & (
	| { children: ReactNode, icon?: never }
	/** Round button with only an icon: it needs a name for screen readers */
	| { icon: ReactElement, 'aria-label': string, children?: never }
)

export const Button = ({ color = 'main', appearance = 'fill', size = 'medium', icon, className, children, ...props }: ButtonProps) =>
	<Base data-tone={color} 
		className={twMerge(
			'inline-flex cursor-pointer items-center justify-center gap-[0.4em] rounded-(--radius-pizi) border-3 px-[0.6em] py-[0.3em] leading-normal font-light tracking-[0.02em]',
			'outline-offset-2 outline-(--tone) transition-[filter] focus-visible:outline-2 not-data-disabled:hover:brightness-115 not-data-disabled:active:brightness-60',
			'data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:size-[1em]',
			appearances[appearance],
			sizes[size],
			icon && 'rounded-full p-[0.3em] [&_svg]:size-[1.2em]',
			className
		)}
		{...props}>
		{icon ?? children}
	</Base>
