import type { ReactElement, ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { twMerge } from 'tailwind-merge'
import type { Appeareance, Color } from '../../../utils/PiziComponent/PiziComponent'
import { Button } from '../../Controls/Button/Button'

const appearances: Record<Appeareance, string> = {
	fill: 'border-(--tone) bg-(--tone) text-(--on-tone)',
	border: 'border-(--tone) bg-surface text-foreground',
	simple: 'border-transparent bg-surface text-foreground'
}

export interface ModalProps extends Pick<Dialog.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete'> {
	title: string
	children: ReactNode
	/** Button that opens the modal. Without it, use `open` and `onOpenChange` */
	trigger?: ReactElement
	/** Buttons at the bottom. Put the ones that close the modal in <ModalClose render={<Button>…</Button>}/> */
	actions?: ReactNode
	color?: Color
	appearance?: Appeareance
	fullScreen?: boolean
	/** Name of the cross, for screen readers */
	closeLabel?: string
	className?: string
}

export const ModalClose = Dialog.Close

export const Modal = ({ title, children, trigger, actions, color = 'main', appearance = 'border', fullScreen, closeLabel = 'Close', className, ...props }: ModalProps) => {
	const fill = appearance === 'fill'

	return <Dialog.Root {...props}>
		{trigger && <Dialog.Trigger render={trigger}/>}
		<Dialog.Portal>
			<Dialog.Backdrop className="fixed inset-0 z-3000 bg-black/60 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0"/>
			<Dialog.Popup data-tone={color}
				className={twMerge(
					'fixed inset-0 z-3000 m-auto flex h-fit max-h-[85dvh] w-fit max-w-[min(92vw,40rem)] flex-col rounded-(--radius-pizi) border-3 font-light shadow-2xl outline-none',
					'transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] data-ending-style:scale-90 data-ending-style:opacity-0 data-starting-style:scale-90 data-starting-style:opacity-0 motion-reduce:transition-none',
					appearances[appearance],
					fullScreen && 'size-full max-h-none max-w-none rounded-none',
					className
				)}>
				<header className="flex items-center justify-between gap-4 px-4 pt-3">
					<Dialog.Title className={twMerge('m-0 border-0 text-3xl font-extralight', fill ? 'text-(--on-tone)' : 'text-(--tone)')}>{title}</Dialog.Title>
					<Dialog.Close render={<Button appearance="simple" color={color} aria-label={closeLabel} className={fill ? 'text-(--on-tone) outline-(--on-tone)' : ''}
						icon={<svg viewBox="0 0 24 24" aria-hidden className="stroke-current stroke-2"><path d="M5 5l14 14M19 5L5 19"/></svg>}/>}/>
				</header>
				{/* Focusable, so the keyboard can scroll it */}
				<div tabIndex={0} className="grow overflow-auto px-4 py-3 -outline-offset-2 outline-current focus-visible:outline-2">{children}</div>
				{actions && <footer className="flex flex-wrap justify-end gap-2 px-4 pb-4">{actions}</footer>}
			</Dialog.Popup>
		</Dialog.Portal>
	</Dialog.Root>
}
