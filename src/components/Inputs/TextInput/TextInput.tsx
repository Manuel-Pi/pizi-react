import { useState, type ComponentProps } from 'react'
import { Field } from '@base-ui/react/field'
import { twMerge } from 'tailwind-merge'
import { FormField, type FormFieldProps } from '../FormField'

export interface TextInputProps extends FormFieldProps, Omit<ComponentProps<'input'>, 'size' | keyof FormFieldProps> {
	/** Name of the button that shows the password, for screen readers */
	revealLabel?: string
}

export const TextInput = ({ label, error, color, className, name, disabled, revealLabel = 'Show password', type = 'text', autoComplete, ...props }: TextInputProps) => {
	const [revealed, setRevealed] = useState(false)
	const password = type === 'password'

	return <FormField {...{ label, error, color, className, name, disabled }}>
		<div className="relative">
			<Field.Control {...props}
				type={revealed ? 'text' : type}
				// A revealed password is a text field: the browser must not save it in its history
				autoComplete={revealed ? 'off' : autoComplete}
				className={twMerge(
					'w-full border-b-2 border-muted bg-transparent py-1 text-xl font-light text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted placeholder:italic',
					'focus:border-(--tone) focus:shadow-[0_2px_0_var(--tone)] data-disabled:opacity-50 data-invalid:not-focus-within:border-error',
					password && 'pr-9'
				)}/>
			{password && <button type="button" aria-label={revealLabel} aria-pressed={revealed} disabled={disabled} onClick={() => setRevealed(!revealed)}
				className="absolute inset-y-0 right-0 cursor-pointer rounded-(--radius-pizi) px-2 text-muted outline-(--tone) focus-visible:outline-2 aria-pressed:text-(--tone)">
				<svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
			</button>}
		</div>
	</FormField>
}
