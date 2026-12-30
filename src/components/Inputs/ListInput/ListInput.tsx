import { useState } from 'react'
import { Button } from '@base-ui/react/button'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import { stepButton } from '../../../utils/styles'
import { FormField, type FormFieldProps } from '../FormField'

export interface ListInputProps extends FormFieldProps {
	/** Same as SelectInput: without a value, the label is the value */
	options: { label: string, value?: string }[]
	value?: string
	/** By default, the first option */
	defaultValue?: string
	onValueChange?: (value: string) => void
	orientation?: 'horizontal' | 'vertical'
	readOnly?: boolean
	/** Names of the two buttons, for screen readers */
	previousLabel?: string
	nextLabel?: string
}

/** Slides from one value to another. For a long list, SelectInput is faster */
export const ListInput = ({
	label, error, color, className, name, disabled, options, value: givenValue, defaultValue, onValueChange,
	orientation = 'horizontal', readOnly, previousLabel = 'Previous', nextLabel = 'Next'
}: ListInputProps) => {
	const items = options.map(({ label, value = label }) => ({ label, value }))
	const [ownValue, setOwnValue] = useState(defaultValue ?? items[0]?.value)
	const value = givenValue ?? ownValue
	const index = items.findIndex(item => item.value === value)
	const vertical = orientation === 'vertical'

	const change = (value: string) => {
		setOwnValue(value)
		onValueChange?.(value)
	}

	// Only for the mouse: the arrow keys already move between the values
	const step = (target: number, name: string, path: string) =>
		<Button tabIndex={-1} aria-label={name} disabled={disabled || readOnly || !items[target]} focusableWhenDisabled onClick={() => change(items[target].value)} className={stepButton}>
			<svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-3"><path d={path}/></svg>
		</Button>
	const previous = step(index - 1, previousLabel, vertical ? 'M4 16l8-8 8 8' : 'M16 4l-8 8 8 8')
	const next = step(index + 1, nextLabel, vertical ? 'M4 8l8 8 8-8' : 'M8 4l8 8-8 8')

	return <FormField {...{ label, error, color, className, name, disabled }} layout="button">
		<RadioGroup value={value} onValueChange={change} readOnly={readOnly}
			className="flex items-center justify-between border-b-2 border-transparent transition-colors focus-within:border-(--tone) data-invalid:not-focus-within:border-error">
			{!vertical && previous}
			<div className="h-9 min-w-0 grow overflow-clip">
				<div className={`flex size-full transition-[translate] duration-200 motion-reduce:transition-none ${vertical ? 'flex-col' : ''}`} style={{ translate: vertical ? `0 ${-100 * index}%` : `${-100 * index}%` }}>
					{items.map(({ label, value }) => <Radio.Root key={value} value={value} aria-label={label}
						className="size-full shrink-0 truncate text-center text-2xl font-light tracking-wide text-foreground outline-none data-disabled:opacity-50">
						{label}
					</Radio.Root>)}
				</div>
			</div>
			{vertical ? <div className="flex flex-col">{previous}{next}</div> : next}
		</RadioGroup>
	</FormField>
}
