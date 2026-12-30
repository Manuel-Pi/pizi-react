import type { ComponentProps } from 'react'
import { Field } from '@base-ui/react/field'
import { twMerge } from 'tailwind-merge'
import { field } from '../../../utils/styles'
import { FormField, type FormFieldProps } from '../FormField'

export interface TextAreaProps extends FormFieldProps, Omit<ComponentProps<'textarea'>, keyof FormFieldProps> {}

/** Starts with three lines, and grows with the text */
export const TextArea = ({ label, error, color, className, name, disabled, ...props }: TextAreaProps) =>
	<FormField {...{ label, error, color, className, name, disabled }}>
		<Field.Control render={<textarea rows={3} {...props}/>}
			className={twMerge(field, 'field-sizing-content max-h-80 min-h-[calc(3lh+0.5rem)] bg-transparent py-1 placeholder:text-muted placeholder:italic')}/>
	</FormField>
