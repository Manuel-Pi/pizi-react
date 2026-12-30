import { Children, cloneElement, isValidElement } from 'react'
import { Toolbar } from '@base-ui/react/toolbar'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { boxes } from '../../../utils/styles'
import { Button, type ButtonProps } from '../Button/Button'

export interface ButtonGroupProps extends Omit<Toolbar.Root.Props, 'className' | 'color' | 'orientation'> {
	color?: Color
	appearance?: Appeareance
	className?: string
}

/** Bar of actions, above or below a table for example. The arrow keys move between its Buttons */
export const ButtonGroup = ({ children, color = 'main', appearance = 'simple', className, ...props }: ButtonGroupProps) =>
	<Toolbar.Root data-tone={color} className={twMerge('flex flex-wrap items-center gap-1.5 rounded-(--radius-pizi) p-1', boxes[appearance], className)} {...props}>
		{Children.map(children, child => isValidElement<ButtonProps>(child) && child.type === Button
			? <Toolbar.Button disabled={child.props.disabled} focusableWhenDisabled={false}
				// Without a background in a simple bar, or with only an icon
				render={cloneElement(child, { appearance: child.props.appearance ?? (appearance === 'simple' || !child.props.children ? 'simple' : 'fill') })}/>
			: child)}
	</Toolbar.Root>
