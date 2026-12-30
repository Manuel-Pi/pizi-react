import { Children, cloneElement, isValidElement, type ReactNode } from 'react'
import { Toolbar } from '@base-ui/react/toolbar'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { boxes } from '../../../utils/styles'
import { Button, type ButtonProps } from '../Button/Button'
import { Tooltip } from '../Tooltip/Tooltip'

export interface ButtonGroupProps extends Omit<Toolbar.Root.Props, 'className' | 'color' | 'orientation'> {
	color?: Color
	appearance?: Appeareance
	/** Side of the line of a `simple` bar */
	line?: 'top' | 'bottom'
	/** Side of the Buttons. To move only some of them to the right, put `className="ml-auto"` on the first one */
	align?: 'left' | 'right'
	className?: string
}

/** Puts a Button in the bar, even inside a Tooltip or as the trigger of a Menu or a Modal */
const toToolbar = (child: ReactNode, appearance: Appeareance): ReactNode => {
	if(!isValidElement<ButtonProps & { trigger?: ReactNode }>(child)) return child
	const { type, props } = child
	if(type === Button) return <Toolbar.Button disabled={props.disabled} focusableWhenDisabled={false}
		// Without a background in a simple bar, or with only an icon
		render={cloneElement(child, { appearance: props.appearance ?? (appearance === 'simple' || !props.children ? 'simple' : 'fill') })}/>
	if(type === Tooltip) return cloneElement(child, {}, toToolbar(props.children, appearance))
	return props.trigger ? cloneElement(child, { trigger: toToolbar(props.trigger, appearance) }) : child
}

/** Bar of actions, above or below a table for example. The arrow keys move between its Buttons */
export const ButtonGroup = ({ children, color = 'main', appearance = 'simple', line = 'top', align = 'left', className, ...props }: ButtonGroupProps) =>
	<Toolbar.Root data-tone={color} className={twMerge('flex flex-wrap items-center gap-1.5 rounded-(--radius-pizi) p-1', boxes[appearance],
		appearance === 'simple' && `rounded-none border-(--tone)/30 ${line === 'top' ? 'border-t' : 'border-b'}`,
		align === 'right' && 'justify-end', className)} {...props}>
		{Children.map(children, child => toToolbar(child, appearance))}
	</Toolbar.Root>
