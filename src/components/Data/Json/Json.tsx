import { REGEX } from 'pizi-utils/regex'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'

const Value = ({ value }: { value: unknown }) => {
	if(typeof value === 'number') return <span className="text-blue">{value}</span>
	if(typeof value === 'boolean') return <span className={value ? 'text-success' : 'text-error'}>{String(value)}</span>
	if(typeof value !== 'string' || !value) return <span className="text-muted">{value === '' ? '""' : String(value)}</span>

	const href = REGEX.url.test(value) ? value : REGEX.email.test(value) && `mailto:${value}`
	return href ? <a href={href} className="wrap-anywhere">{value}</a> : <span className="wrap-anywhere">{value}</span>
}

const Entry = ({ name, value }: { name?: string, value: unknown }) => {
	// A loader can also send dates
	if(value instanceof Date) value = value.toJSON()

	const key = name !== undefined && <span className="wrap-anywhere text-(--tone)">{name}</span>
	if(!value || typeof value !== 'object') return <>{key}<Value value={value}/></>

	const entries = Object.entries(value)
	return <details open className="col-span-full">
		<summary className="w-fit cursor-pointer rounded-sm text-muted outline-(--tone) focus-visible:outline-2">{key} {Array.isArray(value) ? `[${entries.length}]` : `{${entries.length}}`}</summary>
		{/* The names in a column, the values in another */}
		<div className="my-1 ml-1 grid grid-cols-[fit-content(40%)_minmax(0,1fr)] gap-x-4 gap-y-1 border-l border-foreground/20 pl-4">{entries.map(([name, value]) => <Entry key={name} name={name} value={value}/>)}</div>
	</details>
}

export interface JsonProps {
	json: unknown
	color?: Color
	className?: string
}

/** Shows any data, as a tree that can be folded */
export const Json = ({ json, color = 'main', className }: JsonProps) =>
	<div data-tone={color} className={twMerge('text-foreground', className)}><Entry value={json}/></div>
