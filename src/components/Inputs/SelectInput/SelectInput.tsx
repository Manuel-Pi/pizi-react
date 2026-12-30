import { Select } from '@base-ui/react/select'
import { field, popup, popupItem } from '../../../utils/styles'
import { FormField, type FormFieldProps } from '../FormField'

export interface SelectInputProps<Multiple extends boolean | undefined = false> extends FormFieldProps, Omit<Select.Root.Props<string, Multiple>, 'children' | 'items' | keyof FormFieldProps> {
	/** Without a value, the label is the value */
	options: { label: string, value?: string }[]
	placeholder?: string
	/** Adds a field to search in the options, for a long list */
	searchable?: boolean
	searchLabel?: string
	/** Shown when no option matches */
	emptyLabel?: string
}

export const SelectInput = <Multiple extends boolean | undefined = false>({
	label, error, color = 'main', className, name, disabled, options, placeholder,
	searchable, searchLabel = 'Search', emptyLabel = 'No results', ...props
}: SelectInputProps<Multiple>) => {
	const items = options.map(({ label, value = label }) => ({ label, value }))

	const select = <Select.Root {...props} items={items}>
		<Select.Trigger className={`flex cursor-pointer items-center justify-between gap-2 py-1 data-disabled:cursor-not-allowed data-popup-open:border-(--tone) ${field}`}>
			<Select.Value placeholder={placeholder} className="truncate data-placeholder:text-muted data-placeholder:italic"/>
			<Select.Icon className="shrink-0 pr-1 text-muted transition-transform data-popup-open:rotate-180 data-popup-open:text-(--tone) motion-reduce:transition-none">
				<svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-3"><path d="M4 8l8 8 8-8"/></svg>
			</Select.Icon>
		</Select.Trigger>
		<Select.Portal>
			<Select.Positioner sideOffset={4} alignItemWithTrigger={false} className="z-3000 outline-none">
				{/* Rendered at the end of the page, out of the field: it needs its own color */}
				<Select.Popup data-tone={color} className={`flex w-(--anchor-width) flex-col text-xl ${popup}`}>
					{searchable && <>
						<Select.Input aria-label={searchLabel} placeholder={searchLabel} className={`mb-1 bg-transparent px-[0.4em] py-1 placeholder:text-muted placeholder:italic ${field}`}/>
						<Select.Empty className="px-[0.4em] text-muted empty:hidden">{emptyLabel}</Select.Empty>
					</>}
					<Select.List className="overflow-auto outline-none">
						{items.map(({ label, value }) => <Select.Item key={value} value={value}
							className={`mb-0.5 last:mb-0 data-selected:bg-(--tone) data-selected:text-(--on-tone) data-selected:data-highlighted:brightness-120 ${popupItem}`}>
							<Select.ItemText>{label}</Select.ItemText>
						</Select.Item>)}
					</Select.List>
				</Select.Popup>
			</Select.Positioner>
		</Select.Portal>
	</Select.Root>

	return <FormField {...{ label, error, color, className, name, disabled }} layout="button">
		{/* With autoHighlight, Enter takes the first result */}
		{searchable ? <Select.FilterProvider autoHighlight>{select}</Select.FilterProvider> : select}
	</FormField>
}
