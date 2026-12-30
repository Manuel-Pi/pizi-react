import type { Appeareance, Size } from './PiziComponent/PiziComponent'

/** Filled container. Its Buttons take the opposite color, its titles and links the one of the text, or they would not be visible */
export const filled = 'border-(--tone) bg-(--tone) text-(--on-tone) [--inner-tone:var(--on-tone)] [--on-inner-tone:var(--tone)] [--color-heading:currentColor] [--color-link:currentColor]'

export const boxes: Record<Appeareance, string> = {
	fill: filled,
	border: 'border border-(--tone) text-(--tone)',
	simple: 'text-(--tone)'
}

export const sizes: Record<Size, string> = {
	small: 'text-[0.8rem]',
	medium: 'text-base',
	large: 'text-2xl'
}

/** Line and text shared by all the inputs */
export const field = `w-full border-b border-tertiary text-xl text-foreground outline-none transition-[border-color,box-shadow]
	focus-within:border-(--tone) focus-within:shadow-[0_1px_0_var(--tone)] data-invalid:not-focus-within:border-error data-disabled:opacity-50`

/** Panel that opens under a button, and its lines */
export const popup = `max-h-(--available-height) origin-(--transform-origin) rounded-(--radius-pizi) border border-tertiary bg-surface p-1 text-foreground shadow-2xl outline-none
	transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none`
export const popupItem = 'cursor-pointer rounded-[0.4em] px-[0.4em] outline-none data-highlighted:bg-foreground/15'

/** Buttons around a value, to go to the previous or the next one */
export const stepButton = 'cursor-pointer rounded-full p-1 text-muted outline-(--tone) hover:text-(--tone) focus-visible:outline-2 data-disabled:cursor-not-allowed data-disabled:opacity-40'
