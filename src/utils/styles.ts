import type { Appeareance, Size } from './PiziComponent/PiziComponent'

/** Filled container. Titles are in the main color by default: here they follow the text, or they would not be visible */
export const filled = 'border-(--tone) bg-(--tone) text-(--on-tone) [&_:is(h1,h2,h3,h4,h5,h6)]:text-inherit'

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
