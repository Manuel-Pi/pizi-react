import { Progress as Base } from '@base-ui/react/progress'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

export interface ProgressProps {
	label: string
	/** Without it, the bar only shows that something is going on */
	value?: number
	/** The value at the end, 100 by default */
	max?: number
	color?: Color
	className?: string
}

export const Progress = ({ label, value, max, color = 'main', className }: ProgressProps) =>
	<Base.Root value={value ?? null} max={max} data-tone={color} className={twMerge('flex flex-col gap-1', className)}>
		<div className="flex justify-between gap-4 text-sm text-muted">
			<Base.Label>{label}</Base.Label>
			<Base.Value/>
		</div>
		<Base.Track className="h-2 overflow-hidden rounded-full bg-foreground/15">
			<Base.Indicator className="h-full rounded-full bg-(--tone) transition-[width] duration-300 data-indeterminate:w-1/3 data-indeterminate:animate-slide motion-reduce:data-indeterminate:animate-pulse"/>
		</Base.Track>
	</Base.Root>
