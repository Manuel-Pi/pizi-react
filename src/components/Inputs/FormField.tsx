import type { ReactNode } from 'react'
import { Field } from '@base-ui/react/field'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../utils/PiziComponent/PiziComponent'

export interface FormFieldProps {
	label: string
	/** Shown as is, for example an error returned by an action. Without it, the browser's own message is shown on blur */
	error?: string
	color?: Color
	name?: string
	disabled?: boolean
	className?: string
}

interface Props extends FormFieldProps {
	children: ReactNode
	/** Where the label goes. `beside` puts it after the control, `button` is for a control that is a button and not an input */
	layout?: 'above' | 'beside' | 'button'
}

/** Label, control and error message shared by all the inputs */
export const FormField = ({ label, error, color = 'main', className, layout = 'above', children, ...props }: Props) =>
	<Field.Root data-tone={color} invalid={error ? true : undefined} validationMode="onBlur" className={twMerge('flex max-w-72 flex-col gap-1', className)} {...props}>
		{layout === 'beside' ?
			<Field.Label className="m-0 flex w-fit cursor-pointer items-center gap-2 font-light text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50">{children}{label}</Field.Label>
			: <>
				<Field.Label className="text-sm text-muted" {...layout === 'button' && { nativeLabel: false, render: <div/> }}>{label}</Field.Label>
				{children}
			</>}
		{error ? <Field.Error match className="text-sm text-error">{error}</Field.Error> : <Field.Error className="text-sm text-error"/>}
	</Field.Root>
