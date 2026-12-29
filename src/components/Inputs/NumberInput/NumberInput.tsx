import { NumberField } from '@base-ui/react/number-field'
import { FormField, type FormFieldProps } from '../FormField'

/** Set `locale` if the numbers can reach 1000: the server and the browser may not write them the same way */
export interface NumberInputProps extends FormFieldProps, Omit<NumberField.Root.Props, 'children' | keyof FormFieldProps> {
	/** Names of the two buttons, for screen readers */
	decreaseLabel?: string
	increaseLabel?: string
}

const button = 'cursor-pointer rounded-full p-1 text-muted outline-(--tone) hover:text-(--tone) focus-visible:outline-2 data-disabled:cursor-not-allowed data-disabled:opacity-40'

export const NumberInput = ({ label, error, color, className, name, disabled, decreaseLabel = 'Decrease', increaseLabel = 'Increase', ...props }: NumberInputProps) =>
	<FormField {...{ label, error, color, className, name, disabled }}>
		<NumberField.Root {...props}>
			<NumberField.Group className="flex items-center justify-between border-b-2 border-transparent transition-colors focus-within:border-(--tone) data-invalid:border-error">
				<NumberField.Decrement aria-label={decreaseLabel} className={button}>
					<svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-3"><path d="M4 12h16"/></svg>
				</NumberField.Decrement>
				<NumberField.Input className="w-full min-w-0 bg-transparent text-center text-2xl font-light tracking-wide text-foreground outline-none data-disabled:opacity-50"/>
				<NumberField.Increment aria-label={increaseLabel} className={button}>
					<svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-3"><path d="M4 12h16M12 4v16"/></svg>
				</NumberField.Increment>
			</NumberField.Group>
		</NumberField.Root>
	</FormField>
