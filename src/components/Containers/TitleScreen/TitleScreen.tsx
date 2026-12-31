import type { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

export interface TitleScreenProps {
	/** The name of the app */
	name: string
	/** Address of its logo */
	src: string
	/** Shown under the name, once it has left the middle of the page */
	children: ReactNode
	color?: Color
	className?: string
}

/** A whole page without MenuApp, the login for example. The logo and the name start in big in the middle, then go up to make room for the content */
export const TitleScreen = ({ name, src, children, color = 'main', className }: TitleScreenProps) =>
	// Nothing measures the page: the title is always in the middle of what is open, and the content opens under it
	<main className={twMerge('grid min-h-dvh content-center overflow-clip py-4', className)}>
		<div data-tone={color} className="mx-auto w-min animate-title text-5xl font-extralight whitespace-nowrap text-(--tone) [--title-scale:1.7] md:[--title-scale:2.2]">
			{/* As wide as the name, which alone gives the width */}
			<img src={src} alt="" className="mb-4 w-0 min-w-full"/>
			{name}
		</div>
		<div className="grid animate-title-room grid-rows-[1fr]">
			<div className="min-h-0 animate-title-content">{children}</div>
		</div>
	</main>
