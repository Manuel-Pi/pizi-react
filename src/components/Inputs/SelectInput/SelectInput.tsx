import { Select } from '@base-ui/react/select'
import { field } from '../../../utils/styles'
import { FormField, type FormFieldProps } from '../FormField'

export interface SelectInputProps<Multiple extends boolean | undefined = false> extends FormFieldProps, Omit<Select.Root.Props<string, Multiple>, 'children' | 'items' | keyof FormFieldProps> {
	/** Without a value, the label is the value */
	options: { label: string, value?: string }[]
	placeholder?: string
}

export const SelectInput = <Multiple extends boolean | undefined = false>({ label, error, color = 'main', className, name, disabled, options, placeholder, ...props }: SelectInputProps<Multiple>) => {
	const items = options.map(({ label, value = label }) => ({ label, value }))

	return <FormField {...{ label, error, color, className, name, disabled }} layout="button">
		<Select.Root {...props} items={items}>
			<Select.Trigger className={`flex cursor-pointer items-center justify-between gap-2 py-1 data-disabled:cursor-not-allowed data-popup-open:border-(--tone) ${field}`}>
				<Select.Value placeholder={placeholder} className="truncate data-placeholder:text-muted data-placeholder:italic"/>
				<Select.Icon className="shrink-0 pr-1 text-muted transition-transform data-popup-open:rotate-180 data-popup-open:text-(--tone) motion-reduce:transition-none">
					<svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-3"><path d="M4 8l8 8 8-8"/></svg>
				</Select.Icon>
			</Select.Trigger>
			<Select.Portal>
				<Select.Positioner sideOffset={4} alignItemWithTrigger={false} className="z-3000 outline-none">
					{/* Rendered at the end of the page, out of the field: it needs its own color */}
					<Select.Popup data-tone={color} className="max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-auto rounded-(--radius-pizi) border-2 border-tertiary bg-surface p-1 text-xl text-foreground shadow-2xl outline-none transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
						{items.map(({ label, value }) => <Select.Item key={value} value={value}
							className="mb-0.5 cursor-pointer rounded-[0.4em] px-[0.4em] outline-none last:mb-0 data-highlighted:bg-foreground/15 data-selected:bg-(--tone) data-selected:text-(--on-tone) data-selected:data-highlighted:brightness-120">
							<Select.ItemText>{label}</Select.ItemText>
						</Select.Item>)}
					</Select.Popup>
				</Select.Positioner>
			</Select.Portal>
		</Select.Root>
	</FormField>
}
