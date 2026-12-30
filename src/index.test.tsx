import { expect, test } from 'bun:test'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import * as pizi from './index'

const { Accordion, AccordionItem, Alerts, Button, ButtonGroup, CheckBox, Heading, Json, Link, List, ListInput, Menu, Modal, NumberInput, Pagination, SelectInput, Spinner, Switch, Tab, Table, Tabs, TextInput } = pizi

const components: Record<string, ReactElement> = {
	Accordion: <Accordion><AccordionItem title="visible">a</AccordionItem></Accordion>,
	Button: <Button>visible</Button>,
	ButtonGroup: <ButtonGroup><Button>visible</Button></ButtonGroup>,
	CheckBox: <CheckBox label="visible"/>,
	Heading: <Heading tag="h1">visible</Heading>,
	Json: <Json json={{ visible: 1 }}/>,
	Link: <Link to="/">visible</Link>,
	List: <List items={['visible']}/>,
	ListInput: <ListInput values={['visible']}/>,
	Menu: <Menu title="visible" icon={<i/>} links={[]}/>,
	Modal: <Modal title="t" trigger={<Button>visible</Button>}>a</Modal>,
	NumberInput: <NumberInput label="visible"/>,
	Pagination: <Pagination className="visible"/>,
	SelectInput: <SelectInput label="a" options={[{ label: 'visible', value: 'v' }]} defaultValue="v"/>,
	Spinner: <Spinner type="cog" label="visible"/>,
	Switch: <Switch label="visible"/>,
	Table: <Table header={['visible']} data={[['a']]}/>,
	Tabs: <Tabs><Tab title="visible">a</Tab></Tabs>,
	TextInput: <TextInput label="visible"/>
}

for(const [name, element] of Object.entries(components)){
	test(`${name} renders on the server`, () => expect(renderToString(<MemoryRouter>{element}</MemoryRouter>)).toContain('visible'))
}

test('every exported component is tested, except the ones that need a router of their own', () => {
	const exported = Object.keys(pizi).filter(name => /^[A-Z][a-z]/.test(name))
	const others = ['AccordionItem', 'Alerts', 'ClassNameHelper', 'GetBreakpoint', 'MenuApp', 'ModalClose', 'PiziApp', 'Tab', 'Token', 'TokenContext']
	expect(exported.sort()).toEqual([...Object.keys(components), ...others].sort())
})

test('Tabs shows its default panel on the server, and skips a conditional tab', () => {
	const html = renderToString(<Tabs defaultValue={1}><Tab title="a">un</Tab>{false}<Tab title="b">deux</Tab></Tabs>)
	expect(html).toContain('deux')
	expect(html.match(/role="tab"/g)).toHaveLength(2)
})

test('Tabs can be on the left', () => {
	expect(renderToString(<Tabs orientation="vertical"><Tab title="a">un</Tab></Tabs>)).toContain('aria-orientation="vertical"')
})

test('Alerts waits for the browser', () => expect(renderToString(<Alerts/>)).not.toContain('role="alert'))

test('Button can submit a form, and className wins over its own classes', () => {
	const html = renderToString(<Button type="submit" className="rounded-none">ok</Button>)
	expect(html).toContain('type="submit"')
	expect(html).toContain('rounded-none')
	expect(html).not.toContain('rounded-(')
})

test.each([
	['TextInput', <TextInput label="Nom" name="nom" error="Déjà pris"/>],
	['NumberInput', <NumberInput label="Nom" name="nom" error="Déjà pris"/>],
	['CheckBox', <CheckBox label="Nom" name="nom" error="Déjà pris"/>],
	['Switch', <Switch label="Nom" name="nom" error="Déjà pris"/>]
])('%s links its label to its field, and shows the error', (_, element) => {
	const html = renderToString(element)
	expect(html).toContain('name="nom"')
	expect(html).toContain('aria-invalid="true"')
	expect(html).toContain('Déjà pris')
	expect(html.match(/<label[^>]* for="([^"]+)"/)?.[1]).toBe(html.match(/<input[^>]* id="([^"]+)"/)?.[1]!)
})
