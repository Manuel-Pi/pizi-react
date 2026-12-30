import { REGEX } from 'pizi-utils/regex'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

const Value = ({ value }: { value: unknown }) => {
	if(typeof value === 'number') return <span className="text-(--tone)">{value}</span>
	if(typeof value === 'boolean') return <span className={value ? 'text-success' : 'text-error'}>{String(value)}</span>
	if(typeof value !== 'string' || !value) return <span className="text-muted">{value === '' ? '""' : String(value)}</span>

	const href = REGEX.url.test(value) ? value : REGEX.email.test(value) && `mailto:${value}`
	return href ? <a href={href} className="m-0 min-w-0 wrap-anywhere">{value}</a> : <span className="min-w-0 wrap-anywhere">{value}</span>
}

const Entry = ({ name, value }: { name?: string, value: unknown }) => {
	// A loader can also send dates
	if(value instanceof Date) value = value.toJSON()

	const key = name !== undefined && <span className="shrink-0 text-muted">{name}:</span>
	if(!value || typeof value !== 'object') return <div className="flex gap-2">{key}<Value value={value}/></div>

	const entries = Object.entries(value)
	return <details open>
		<summary className="w-fit cursor-pointer rounded-sm text-muted outline-(--tone) focus-visible:outline-2">{key} {Array.isArray(value) ? `[${entries.length}]` : `{${entries.length}}`}</summary>
		<div className="ml-1 border-l border-foreground/20 pl-3">{entries.map(([name, value]) => <Entry key={name} name={name} value={value}/>)}</div>
	</details>
}

export interface JsonProps {
	json: unknown
	color?: Color
	className?: string
}

/** Shows any data, as a tree that can be folded */
export const Json = ({ json, color = 'main', className }: JsonProps) =>
	<div data-tone={color} className={twMerge('text-sm font-light text-foreground', className)}><Entry value={json}/></div>
