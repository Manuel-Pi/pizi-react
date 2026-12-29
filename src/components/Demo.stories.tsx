import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type FormEvent } from 'react'
import { Modal, ModalClose } from './Containers/Modal/Modal'
import { Button } from './Controls/Button/Button'
import { Switch } from './Controls/Switch/Switch'
import { CheckBox } from './Inputs/CheckBox/CheckBox'
import { NumberInput } from './Inputs/NumberInput/NumberInput'
import { SelectInput } from './Inputs/SelectInput/SelectInput'
import { TextInput } from './Inputs/TextInput/TextInput'

const meta: Meta = { title: 'Demo' }
export default meta

/** The rebuilt components together, to judge the look */
export const Default: StoryObj = {
	render: () => {
		const [name, setName] = useState<string>()
		const [open, setOpen] = useState(false)

		const submit = (event: FormEvent<HTMLFormElement>) => {
			event.preventDefault()
			setName(String(new FormData(event.currentTarget).get('name')))
			setOpen(true)
		}

		return <form onSubmit={submit} className="mx-auto flex max-w-80 flex-col gap-6 p-8">
			<h2>Créer un compte</h2>
			<TextInput label="Nom" name="name" required/>
			<TextInput label="Courriel" name="email" type="email" placeholder="nom@exemple.com" required/>
			<TextInput label="Mot de passe" name="password" type="password" minLength={8} autoComplete="new-password" revealLabel="Afficher le mot de passe" required/>
			<SelectInput label="Pays" name="country" placeholder="Choisir ..." options={[{ label: 'Canada', value: 'ca' }, { label: 'France', value: 'fr' }, { label: 'Italie', value: 'it' }]} required/>
			<NumberInput label="Joueurs" name="players" defaultValue={2} min={1} max={8} decreaseLabel="Moins" increaseLabel="Plus"/>
			<Switch label="Recevoir les nouvelles" name="news" defaultChecked/>
			<CheckBox label="J'accepte les conditions" name="terms" required/>
			<div className="flex justify-end gap-2">
				<Button type="reset" appearance="simple">Effacer</Button>
				<Button type="submit">Créer</Button>
			</div>
			<Modal open={open} onOpenChange={setOpen} title={`Bienvenue ${name}`} closeLabel="Fermer" actions={<ModalClose render={<Button>Continuer</Button>}/>}>
				<p>Ton compte est prêt.</p>
			</Modal>
		</form>
	}
}
