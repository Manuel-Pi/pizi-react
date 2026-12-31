import { useEffect, useMemo, useRef } from 'react'
import { debounce } from 'pizi-utils/functions'
import { TextInput, type TextInputProps } from '../TextInput/TextInput'

export interface SearchInputProps extends Omit<TextInputProps, 'ref' | 'type' | 'revealLabel' | 'value' | 'defaultValue' | 'onChange'> {
	/** The current search, from the URL for example. The field follows it, except while it has the focus */
	value?: string
	/** Called with the text when the typing stops: ask the server there */
	onSearch: (text: string) => void
	/** How long the typing must stop, in milliseconds */
	delay?: number
}

/** Searches while typing, without a button */
export const SearchInput = ({ value = '', onSearch, delay = 300, ...props }: SearchInputProps) => {
	const input = useRef<HTMLInputElement>(null)
	// The one of the last render: the page can change during the delay
	const search = useRef(onSearch)
	useEffect(() => { search.current = onSearch })
	const searchLater = useMemo(() => debounce((text: string) => search.current(text), delay), [delay])

	// Changed elsewhere, by a link for example. A late answer must not replace what is being typed
	useEffect(() => { if(input.current && input.current !== document.activeElement) input.current.value = value }, [value])

	// A search that starts after leaving the page would come back to it
	useEffect(() => searchLater.cancel, [searchLater])

	return <TextInput {...props} ref={input} type="search" defaultValue={value} onChange={({ target }) => searchLater(target.value)}/>
}
