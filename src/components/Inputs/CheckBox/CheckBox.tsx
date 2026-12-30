import { Checkbox } from '@base-ui/react/checkbox'
import { FormField, type FormFieldProps } from '../FormField'

export interface CheckBoxProps extends FormFieldProps, Omit<Checkbox.Root.Props, 'children' | keyof FormFieldProps> {}

export const CheckBox = ({ label, error, color, className, name, disabled, ...props }: CheckBoxProps) =>
	<FormField {...{ label, error, color, className, name, disabled }} layout="beside">
		<Checkbox.Root {...props}
			className="flex size-6 shrink-0 items-center justify-center rounded-[0.4em] border-3 border-tertiary outline-offset-2 outline-(--tone) focus-visible:outline-2 data-invalid:border-error">
			<Checkbox.Indicator className="text-(--tone) transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] data-ending-style:scale-0 data-starting-style:scale-0 motion-reduce:transition-none">
				<svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-none stroke-current stroke-4"><path d="M4 12l6 6L21 5"/></svg>
			</Checkbox.Indicator>
		</Checkbox.Root>
	</FormField>
