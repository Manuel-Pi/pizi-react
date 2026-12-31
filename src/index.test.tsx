import { expect, test } from 'bun:test'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router'
import * as pizi from './index'

const { Accordion, AccordionItem, Alerts, Avatar, BackLink, Badge, BarChart, Button, ButtonGroup, CheckBox, ErrorScreen, Json, List, ListInput, ListItem, Menu, MenuApp, MenuItem, Modal, NumberInput, Pagination, Progress, RadioInput, SearchInput, SelectInput, Spinner, Stat, Switch, Tab, Table, Tabs, TextArea, TextInput, TitleScreen, Tooltip } = pizi

const components: Record<string, ReactElement> = {
	Accordion: <Accordion><AccordionItem title="visible">a</AccordionItem></Accordion>,
	Avatar: <Avatar name="visible"/>,
	BackLink: <BackLink to="/">visible</BackLink>,
	Badge: <Badge>visible</Badge>,
	BarChart: <BarChart label="visible" data={[{ label: 'a', value: 1 }]}/>,
	Button: <Button>visible</Button>,
	ButtonGroup: <ButtonGroup><Button>visible</Button></ButtonGroup>,
	CheckBox: <CheckBox label="visible"/>,
	Json: <Json json={{ visible: 1 }}/>,
	List: <List><ListItem>visible</ListItem></List>,
	ListInput: <ListInput label="a" options={[{ label: 'visible' }]}/>,
	Menu: <Menu trigger={<Button>visible</Button>}><MenuItem>a</MenuItem></Menu>,
	MenuApp: <MenuApp links={[]}>visible</MenuApp>,
	Modal: <Modal title="t" trigger={<Button>visible</Button>}>a</Modal>,
	NumberInput: <NumberInput label="visible"/>,
	Pagination: <Pagination page={1} pageCount={2} onPageChange={() => {}} className="visible"/>,
	Progress: <Progress label="visible"/>,
	RadioInput: <RadioInput label="a" options={[{ label: 'visible' }]}/>,
	SearchInput: <SearchInput label="visible" onSearch={() => {}}/>,
	SelectInput: <SelectInput label="a" options={[{ label: 'visible', value: 'v' }]} defaultValue="v"/>,
	Spinner: <Spinner label="visible"/>,
	Stat: <Stat value={1} label="visible"/>,
	Switch: <Switch label="visible"/>,
	Table: <Table columns={[{ title: 'visible' }]} data={[]}/>,
	Tabs: <Tabs><Tab title="visible">a</Tab></Tabs>,
	TextArea: <TextArea label="visible"/>,
	TextInput: <TextInput label="visible"/>,
	TitleScreen: <TitleScreen name="a" src="/icon.svg">visible</TitleScreen>,
	Tooltip: <Tooltip text="a"><Button>visible</Button></Tooltip>
}

for(const [name, element] of Object.entries(components)){
	test(`${name} renders on the server`, () => expect(renderToString(<MemoryRouter>{element}</MemoryRouter>)).toContain('visible'))
}

test('every exported component is tested, except the ones that need a router of their own', () => {
	const exported = Object.keys(pizi).filter(name => /^[A-Z][a-z]/.test(name))
	const others = ['AccordionItem', 'Alerts', 'ErrorScreen', 'Icon', 'ListItem', 'MenuItem', 'ModalClose', 'Tab']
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

const cells = (html: string) => [...html.matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(match => match[1])

test('Table is sorted on the server, with accents, numbers and empty values', () => {
	const sorted = (values: (string | number | undefined)[], direction: 'ascending' | 'descending' = 'ascending') =>
		cells(renderToString(<Table data={values.map((value, id) => ({ id, value }))} columns={[{ title: 'a', value: row => row.value }]} defaultSort={{ title: 'a', direction }}/>))
	expect(sorted(['zoo', 'été', 'Eau', 'n10', 'n2'])).toEqual(['Eau', 'été', 'n2', 'n10', 'zoo'])
	expect(sorted([10, -5, 2.5, undefined], 'descending')).toEqual(['10', '2.5', '-5', ''])
})

test('Table shows render, sorts with value, and keeps the order of the data by default', () => {
	const sizes = ['S', 'M', 'L'], data = ['L', 'S', 'M'].map(id => ({ id }))
	const columns = [{ title: 'Size', value: (row: { id: string }) => sizes.indexOf(row.id), render: (row: { id: string }) => <b>{row.id}</b> }]
	expect(cells(renderToString(<Table data={data} columns={columns}/>))).toEqual(['<b>L</b>', '<b>S</b>', '<b>M</b>'])
	const html = renderToString(<Table data={data} columns={columns} defaultSort={{ title: 'Size', direction: 'ascending' }}/>)
	expect(cells(html)).toEqual(['<b>S</b>', '<b>M</b>', '<b>L</b>'])
	expect(html).toContain('aria-sort="ascending"')
})

test('Table splits the sorted data into pages, or leaves the order and the pages to the database', () => {
	const props = { data: [3, 1, 2].map(id => ({ id })), columns: [{ title: 'Id', value: (row: { id: number }) => row.id }] }
	const sort = { title: 'Id', direction: 'ascending' as const }
	const html = renderToString(<Table {...props} defaultSort={sort} pageSize={2}/>)
	expect(cells(html)).toEqual(['1', '2'])
	expect(html).toContain('1/2')
	expect(renderToString(<Table {...props} pageSize={3}/>)).not.toContain('Pagination')

	const database = (page: number, pageCount: number) => renderToString(<Table {...props} sort={sort} onSortChange={() => {}} page={page} pageCount={pageCount} onPageChange={() => {}}/>)
	expect(cells(database(2, 9))).toEqual(['3', '1', '2'])
	expect(database(2, 9)).toContain('2/9')
	expect(database(1, 1)).not.toContain('Pagination')
	expect(database(2, 1)).toContain('aria-label="Page 1"')
})

test('Pagination goes back to a real page', () => {
	const pages = (page: number, pageCount: number) => [...renderToString(<Pagination page={page} pageCount={pageCount} onPageChange={() => {}}/>).matchAll(/aria-label="Page (\d+)"/g)].map(match => +match[1])
	expect(pages(2, 5)).toEqual([1, 1, 3, 5])
	expect(pages(99, 5)).toEqual([1, 5, 5, 5])
	expect(pages(1, 0)).toEqual([1, 1, 1, 1])
})

test('Button draws an icon, with or without a text', () => {
	const alone = renderToString(<Button icon={pizi.faCog} aria-label="Settings"/>), both = renderToString(<Button icon={pizi.faCog}>Settings</Button>)
	expect(alone).toContain('rounded-full')
	expect(both).toMatch(/<svg.*<\/svg>Settings/)
	expect(both).not.toContain('rounded-full')
})

test('Button follows its container, unless it has a color', () => {
	expect(renderToString(<Button>a</Button>)).toContain('data-tone="auto"')
	expect(renderToString(<Button color="blue">a</Button>)).toContain('data-tone="blue"')
})

test('ButtonGroup is a toolbar, and its icons have no background', () => {
	const html = renderToString(<ButtonGroup aria-label="Actions"><Button icon={pizi.faCog} aria-label="Settings"/><Button disabled>b</Button>{false}<i>c</i></ButtonGroup>)
	expect(html).toContain('role="toolbar"')
	expect(html.match(/<button[^>]*Settings[^>]*>/)?.[0]).toContain('bg-transparent')
	expect(html.match(/<button[^>]* disabled/g)).toHaveLength(1)
	expect(html).toContain('<i>c</i>')
})

test('The buttons of a simple ButtonGroup are simple, unless they have an appearance', () => {
	const button = (props = {}) => renderToString(<ButtonGroup appearance="simple"><Button {...props}>a</Button></ButtonGroup>)
	expect(button()).toContain('bg-transparent')
	expect(button({ appearance: 'fill' })).not.toContain('bg-transparent')
})

test('Spinner draws an icon of Font Awesome or its own, and always has a name', () => {
	const html = renderToString(<Spinner icon={pizi.faCog}/>)
	expect(html).toContain('<path d="M')
	expect(html).toContain('Loading')
	expect(renderToString(<Spinner icon={<b>mine</b>}/>)).toContain('<b>mine</b>')
})

test('ErrorScreen tells a missing page from another error', () => {
	const at = (path: string, errors = {}) => renderToString(<RouterProvider router={createMemoryRouter([{ id: 'home', path: '/', errorElement: <ErrorScreen/> }], { initialEntries: [path], hydrationData: { errors } })}/>)
	expect(at('/missing', { home: { status: 404, statusText: 'Not Found', internal: true, data: '' } })).toContain('does not seem to exist')
	expect(at('/', { home: new Error('bug') })).toContain('something unexpected')
})

test('ListInput starts on its value, in the form too', () => {
	const checked = (props = {}) => renderToString(<ListInput label="a" name="day" options={[{ label: 'Monday', value: 'mon' }, { label: 'Tuesday', value: 'tue' }]} {...props}/>).match(/<input[^>]*checked=""[^>]*>/g)
	expect(checked()).toHaveLength(1)
	expect(checked()?.[0]).toMatch(/name="day".*value="mon"|value="mon".*name="day"/)
	expect(checked({ defaultValue: 'tue' })?.[0]).toContain('value="tue"')
	expect(checked({ defaultValue: 'tue', value: 'mon' })?.[0]).toContain('value="mon"')
})

test('Json shows the empty values and the dates, and only links to the web and to emails', () => {
	const html = renderToString(<Json json={{ nothing: null, empty: '', off: false, zero: 0, at: new Date(0), list: [], site: 'https://a.com/b', mail: 'a@b.com', trap: 'javascript:alert(1)' }}/>)
	for(const text of ['>null<', '>&quot;&quot;<', '>false<', '>0<', '1970-01-01T00:00:00.000Z', '[0]']) expect(html).toContain(text)
	expect([...html.matchAll(/href="([^"]+)"/g)].map(match => match[1])).toEqual(['https://a.com/b', 'mailto:a@b.com'])
	expect(renderToString(<Json json="alone"/>)).toContain('alone')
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

test('ListItem takes the icon of its List, unless it has its own, and a nested List starts again', () => {
	const html = renderToString(<List icon="→"><ListItem>a</ListItem><ListItem icon="!">b<List><ListItem>c</ListItem></List></ListItem></List>)
	expect(html.match(/→|!/g)).toEqual(['→', '!'])
	expect(renderToString(<List numbered><ListItem>a</ListItem></List>)).toStartWith('<ol')
})

test('Avatar shows the first and last initials, under the picture', () => {
	const initials = (name: string) => renderToString(<Avatar name={name}/>).replace(/<[^>]*>/g, '')
	expect(['Ada King Lovelace', 'Ada', ' ada  lovelace ', ''].map(initials)).toEqual(['AL', 'A', 'al', ''])
	expect(renderToString(<Avatar name="Ada" src="/ada.png"/>)).toMatch(/>A<.*background-image:url\(&quot;\/ada.png&quot;\)/)
})

test('Progress gives its value to screen readers, unless it is not known', () => {
	expect(renderToString(<Progress label="a" value={1} max={4}/>)).toContain('aria-valuenow="1"')
	expect(renderToString(<Progress label="a" value={0}/>)).toContain('aria-valuenow="0"')
	expect(renderToString(<Progress label="a"/>)).not.toContain('aria-valuenow')
})
