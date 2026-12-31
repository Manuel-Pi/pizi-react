import { Popover } from '@base-ui/react/popover'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'
import { popup } from '../../../utils/styles'
import { Button } from '../../Controls/Button/Button'
import { SearchInput } from '../../Inputs/SearchInput/SearchInput'

interface Props {
	/** Name of the button and of the field */
	label: string
	value?: string
	onChange: (text: string) => void
	color?: Color
}

/** Button in the title of a column, that opens its filter. It is full when it hides some rows */
export const ColumnFilter = ({ label, value, onChange, color }: Props) =>
	<Popover.Root>
		<Popover.Trigger render={<Button appearance="simple" size="small" aria-label={value ? `${label}: ${value}` : label}
			icon={<svg viewBox="0 0 24 24" aria-hidden className={twMerge('stroke-current stroke-2', value ? 'fill-current' : 'fill-none')}><path strokeLinejoin="round" d="M3 4h18l-7 9v7l-4-2v-5Z"/></svg>}/>}/>
		{/* Mounted when closed too: a text typed just before closing is still searched */}
		<Popover.Portal keepMounted>
			<Popover.Positioner sideOffset={4} align="start" className="z-3000 outline-none">
				<Popover.Popup aria-label={label} className={twMerge(popup, 'p-3')}>
					<SearchInput label={label} value={value} onSearch={onChange} color={color}/>
				</Popover.Popup>
			</Popover.Positioner>
		</Popover.Portal>
	</Popover.Root>
