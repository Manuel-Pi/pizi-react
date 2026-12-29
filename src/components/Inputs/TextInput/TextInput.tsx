import { useState, type ComponentProps } from 'react'
import { Field } from '@base-ui/react/field'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

export interface TextInputProps extends Omit<ComponentProps<'input'>, 'color' | 'size'> {
	label: string
	/** Shown as is, for example an error returned by an action. Without it, the browser's own message is shown on blur */
	error?: string
	color?: Color
	/** Name of the button that shows the password, for screen readers */
	revealLabel?: string
}

export const TextInput = ({ label, error, color = 'main', revealLabel = 'Show password', className, name, disabled, type = 'text', autoComplete, ...props }: TextInputProps) => {
	const [revealed, setRevealed] = useState(false)
	const password = type === 'password'

	return <Field.Root data-tone={color} name={name} disabled={disabled} invalid={error ? true : undefined} validationMode="onBlur" className={twMerge('flex max-w-72 flex-col gap-1', className)}>
		<Field.Label className="text-sm text-muted">{label}</Field.Label>
		<div className="relative">
			<Field.Control {...props}
				type={revealed ? 'text' : type}
				// A revealed password is a text field: the browser must not save it in its history
				autoComplete={revealed ? 'off' : autoComplete}
				className={twMerge(
					'w-full border-b-2 border-muted bg-transparent py-1 text-xl font-light text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted placeholder:italic',
					'focus:border-(--tone) focus:shadow-[0_2px_0_var(--tone)] data-disabled:opacity-50 data-invalid:border-error',
					password && 'pr-9'
				)}/>
			{password && <button type="button" aria-label={revealLabel} aria-pressed={revealed} disabled={disabled} onClick={() => setRevealed(!revealed)}
				className="absolute inset-y-0 right-0 cursor-pointer rounded-(--radius-pizi) px-2 text-muted outline-(--tone) focus-visible:outline-2 aria-pressed:text-(--tone)">
				<svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
			</button>}
		</div>
		{error ? <Field.Error match className="text-sm text-error">{error}</Field.Error> : <Field.Error className="text-sm text-error"/>}
	</Field.Root>
}
