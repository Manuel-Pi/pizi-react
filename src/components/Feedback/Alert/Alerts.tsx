import type { ReactNode } from 'react'
import { Toast } from '@base-ui/react/toast'
import { twMerge } from 'tailwind-merge'
import type { Color } from '../../../utils/PiziComponent/PiziComponent'
import { filled } from '../../../utils/styles'
import { Button } from '../../Controls/Button/Button'
import { CrossIcon } from '../../CrossIcon'

const manager = Toast.createToastManager<{ color: Color }>()

export interface AlertOptions {
	color?: Color
	/** In milliseconds, 0 to keep it until it is closed */
	timeout?: number
}

/** Shows an alert in <Alerts/>. Only in the browser: in an event or an effect */
export const showAlert = (content: ReactNode, { color = 'blue', timeout = 4000 }: AlertOptions = {}) => {
	// Screen readers read an error right away, the others when they are done speaking
	manager.add({ title: content, timeout, data: { color }, priority: color === 'error' ? 'high' : 'low' })
}

export interface AlertsProps {
	/** Name of the cross, for screen readers */
	closeLabel?: string
	/** For example to move them: `top-4 bottom-auto` */
	className?: string
}

const List = ({ closeLabel }: { closeLabel: string }) => Toast.useToastManager<{ color: Color }>().toasts.map(toast =>
	<Toast.Root key={toast.id} toast={toast} data-tone={toast.data?.color}
		className="mt-2 h-(--toast-height) overflow-hidden rounded-(--radius-pizi) shadow-lg transition-all duration-300 [translate:var(--toast-swipe-movement-x)_var(--toast-swipe-movement-y)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-limited:hidden data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none">
		<Toast.Content className={`flex items-start justify-between gap-2 py-2 pr-2 pl-4 font-light ${filled}`}>
			<Toast.Title render={<div/>} className="min-w-0 py-1 wrap-anywhere"/>
			<Toast.Close render={<Button appearance="simple" icon={<CrossIcon/>} aria-label={closeLabel} className="shrink-0 text-(--on-tone) outline-(--on-tone)"/>}/>
		</Toast.Content>
	</Toast.Root>)

/** To put once, at the root of the app: it shows the alerts sent with showAlert */
export const Alerts = ({ closeLabel = 'Close', className }: AlertsProps) =>
	<Toast.Provider toastManager={manager}>
		<Toast.Portal>
			<Toast.Viewport className={twMerge('fixed right-4 bottom-4 z-4000 flex w-[min(24rem,calc(100vw-2rem))] flex-col-reverse outline-none', className)}>
				<List closeLabel={closeLabel}/>
			</Toast.Viewport>
		</Toast.Portal>
	</Toast.Provider>
