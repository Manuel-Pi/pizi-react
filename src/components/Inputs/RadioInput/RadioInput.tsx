import { Field } from '@base-ui/react/field'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import { FormField, type FormFieldProps } from '../FormField'

export interface RadioInputProps extends FormFieldProps, Omit<RadioGroup.Props<string>, 'children' | keyof FormFieldProps> {
	/** Same as SelectInput: without a value, the label is the value */
	options: { label: string, value?: string }[]
	orientation?: 'horizontal' | 'vertical'
}

/** Shows all the options. For more than five, SelectInput takes less space */
export const RadioInput = ({ label, error, color, className, name, disabled, options, orientation = 'vertical', ...props }: RadioInputProps) =>
	<FormField {...{ label, error, color, className, name, disabled }} layout="button">
		<RadioGroup {...props} className={`flex gap-x-6 gap-y-2 ${orientation === 'vertical' ? 'flex-col' : 'flex-wrap'}`}>
			{options.map(({ label, value = label }) => <Field.Item key={value}>
				<Field.Label className="flex w-fit cursor-pointer items-center gap-2 text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50">
					<Radio.Root value={value} className="flex size-6 shrink-0 items-center justify-center rounded-full border border-tertiary outline-offset-2 outline-(--tone) focus-visible:outline-2 data-invalid:border-error">
						<Radio.Indicator className="size-2.5 rounded-full bg-(--tone) transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] data-ending-style:scale-0 data-starting-style:scale-0 motion-reduce:transition-none"/>
					</Radio.Root>
					{label}
				</Field.Label>
			</Field.Item>)}
		</RadioGroup>
	</FormField>
