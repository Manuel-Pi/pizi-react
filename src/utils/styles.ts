import type { Appeareance, Size } from './PiziComponent/PiziComponent'

/** Filled container. Its Buttons take the opposite color, its titles and links the one of the text, or they would not be visible */
export const filled = 'border-(--tone) bg-(--tone) text-(--on-tone) [--inner-tone:var(--on-tone)] [--on-inner-tone:var(--tone)] [--color-heading:currentColor] [--color-link:currentColor]'

export const boxes: Record<Appeareance, string> = {
	fill: filled,
	border: 'border-3 border-(--tone) text-(--tone)',
	simple: 'text-(--tone)'
}

export const sizes: Record<Size, string> = {
	small: 'text-[0.8rem]',
	medium: 'text-base',
	large: 'text-2xl'
}

/** Buttons around a value, to go to the previous or the next one */
export const stepButton = 'cursor-pointer rounded-full p-1 text-muted outline-(--tone) hover:text-(--tone) focus-visible:outline-2 data-disabled:cursor-not-allowed data-disabled:opacity-40'
