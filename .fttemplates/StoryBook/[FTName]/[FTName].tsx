import type { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

export interface [FTName]Props {
	children: ReactNode
	color?: Color
	className?: string
}

export const [FTName] = ({ children, color = 'main', className }: [FTName]Props) =>
	<div data-tone={color} className={twMerge('text-(--tone)', className)}>{children}</div>
