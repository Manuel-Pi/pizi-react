import { Switch as Base } from '@base-ui/react/switch'
import { FormField, type FormFieldProps } from '../../Inputs/FormField'

export interface SwitchProps extends FormFieldProps, Omit<Base.Root.Props, 'children' | keyof FormFieldProps> {}

export const Switch = ({ label, error, color, className, name, disabled, ...props }: SwitchProps) =>
	<FormField {...{ label, error, color, className, name, disabled }} layout="beside">
		<Base.Root {...props}
			className="flex h-6 w-11 shrink-0 rounded-full border-3 border-teritary outline-offset-2 outline-(--tone) transition-colors focus-visible:outline-2 data-checked:border-(--tone) data-checked:bg-(--tone) data-invalid:border-error">
			<Base.Thumb className="size-4.5 rounded-full bg-teritary transition-[translate,background-color] duration-200 data-checked:translate-x-5 data-checked:bg-(--on-tone) motion-reduce:transition-none"/>
		</Base.Root>
	</FormField>
