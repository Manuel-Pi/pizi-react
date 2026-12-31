import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

export interface BarChartProps {
	label: string
	/** From left to right: the days of a month for example */
	data: { label: string, value: number }[]
	color?: Color
	className?: string
}

/** One series. It shows the value of one bar, the last one at first: the mouse, a finger or the arrows choose another one */
export const BarChart = ({ label, data, color = 'main', className }: BarChartProps) => {
	const last = data.length - 1
	const [chosen, setChosen] = useState(last)
	const index = Math.min(chosen, last)
	const bar = data[index]
	const max = Math.max(1, ...data.map(({ value }) => value))

	return <div data-tone={color} className={twMerge('flex flex-col gap-2 rounded-(--radius-pizi) outline-offset-4 outline-(--tone) has-focus-visible:outline-2', className)}>
		<div className="flex items-baseline justify-between gap-4 text-sm text-muted">
			<span>{label}</span>
			<span aria-hidden className="shrink-0">{bar?.label} <strong className="ml-1 text-xl font-normal text-foreground">{bar?.value}</strong></span>
		</div>
		{/* For the keyboard and the screen readers: one stop, whatever the number of bars */}
		<input type="range" className="sr-only" aria-label={label} aria-valuetext={bar && `${bar.label} : ${bar.value}`} max={last} value={index} onChange={({ target }) => setChosen(target.valueAsNumber)}/>
		<div className="flex h-32 border-b border-foreground/20">
			{data.map(({ value }, position) => <div key={position} onPointerEnter={() => setChosen(position)}
				className={twMerge('flex grow items-end justify-center rounded-t-[4px] px-px', position === index && 'bg-foreground/10')}>
				<div className={twMerge('w-full max-w-6 rounded-t-[4px] bg-(--tone)', position !== index && 'opacity-70')} style={{ height: `${value / max * 100}%` }}/>
			</div>)}
		</div>
		<div aria-hidden className="flex justify-between text-xs text-muted">
			<span>{data[0]?.label}</span>
			<span>{data[last]?.label}</span>
		</div>
	</div>
}
