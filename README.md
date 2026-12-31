# pizi-react

React components for [React Router](https://reactrouter.com) apps, rendered on the server or in the browser. Built on [Base UI](https://base-ui.com) for the behavior and the accessibility, and on [Tailwind CSS](https://tailwindcss.com) for the style.

## Install

```bash
bun add git+ssh://git@github.com/Manuel-Pi/pizi-react.git#v2.8.0
```

The app also needs `react` 19, `react-router` 8, `tailwindcss` 4 and Vite: the package contains TypeScript, compiled with the app.

## Set up

`vite.config.ts`: without `optimizeDeps`, the page does not respond the first time the dev server starts.

```ts
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [tailwindcss(), reactRouter()],
	optimizeDeps: { include: ['pizi-react'] }
})
```

`app/app.css`:

```css
@import "tailwindcss";
@import "pizi-react/theme.css";
```

`app/root.tsx`:

```tsx
import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { Alerts, MenuApp } from 'pizi-react'
import './app.css'

// The page for a 404 and for any other error
export { ErrorScreen as ErrorBoundary } from 'pizi-react'

export const Layout = ({ children }: { children: ReactNode }) =>
	<html lang="en">
		<head>
			<meta charSet="utf-8"/>
			<meta name="viewport" content="width=device-width, initial-scale=1"/>
			<Meta/>
			<Links/>
		</head>
		<body>
			{children}
			{/* Once in the app: it shows the alerts of showAlert */}
			<Alerts/>
			<ScrollRestoration/>
			<Scripts/>
		</body>
	</html>

export default () => <MenuApp links={[{ to: '/', title: 'Home' }]}><Outlet/></MenuApp>
```

`actions` puts your own buttons in the bar of `MenuApp`, before the user and the button of the menu: `actions={<Button appearance="simple" icon={faBell} aria-label="Notifications"/>}`.

## Components

`bun storybook` shows them all, with their props and their code.

| | |
|---|---|
| Containers | `Accordion` and `AccordionItem`, `MenuApp`, `Modal` and `ModalClose`, `Tabs` and `Tab`, `TitleScreen` |
| Controls | `BackLink`, `Button`, `ButtonGroup`, `Menu` and `MenuItem`, `Pagination`, `Switch`, `Tooltip` |
| Data | `Avatar`, `Badge`, `BarChart`, `Icon`, `Json`, `List` and `ListItem`, `Stat`, `Table` |
| Feedback | `Alerts` and `showAlert`, `ErrorScreen`, `Progress`, `Spinner` |
| Inputs | `CheckBox`, `ListInput`, `NumberInput`, `RadioInput`, `SearchInput`, `SelectInput` (`searchable` for a long list), `TextArea`, `TextInput` |

Most of them share these props:

- `color`: `main`, `secondary`, `tertiary`, `blue`, `success`, `warn` or `error`
- `appearance`: `simple`, `border` or `fill`. By default, `fill` for `Button` and `simple` for the others
- `icon`: an icon of [Font Awesome](https://fontawesome.com/search?ic=free&s=solid), or any element
- `className`: Tailwind classes, which win over the ones of the component

```tsx
import { faTrash } from '@fortawesome/free-solid-svg-icons/faTrash'
import { Button, List, ListItem } from 'pizi-react'

<Button color="error" appearance="border" icon={faTrash}>Delete</Button>

<List icon="→">
	<ListItem>Milk</ListItem>
	<ListItem>Bread</ListItem>
</List>
```

### Forms

The inputs are sent with the form, even before the JavaScript is loaded.

```tsx
import { Form } from 'react-router'
import { Button, TextInput } from 'pizi-react'
import type { Route } from './+types/home'

export const action = async ({ request }: Route.ActionArgs) => {
	const email = String((await request.formData()).get('email'))
	return { error: email.endsWith('@example.com') ? undefined : 'Use your work email' }
}

export default ({ actionData }: Route.ComponentProps) =>
	<Form method="post">
		<TextInput label="Email" name="email" type="email" required error={actionData?.error}/>
		<Button type="submit">Send</Button>
	</Form>
```

Give a `locale` to `NumberInput` if its numbers can reach 1000: the server and the browser may not write them the same way.

### Search and filters

`SearchInput` calls `onSearch` when the typing stops, after a `delay` of 300 ms by default. With the search in the URL, the `loader` of the page gets it, and React Router cancels the request before.

```tsx
const [params, setParams] = useSearchParams()

<SearchInput label="Search" value={params.get('search') ?? ''}
	onSearch={search => setParams({ search }, { replace: true, preventScrollReset: true })}/>
```

`filter: 'text'` on a column of `Table` puts the same field behind a button of its title. `Table` filters its `data`, or leaves it to the server with `filters` and `onFiltersChange`.

### Alerts

`showAlert` only works in the browser: call it in an event or an effect.

```tsx
<Button onClick={() => showAlert('Saved', { color: 'success' })}>Save</Button>
```

### Language

The few texts of the components are in English, and each one has a prop: `closeLabel`, `homeLabel`, `notFoundMessage`...

## Theme

Change any variable after the import:

```css
@import "tailwindcss";
@import "pizi-react/theme.css";

@theme {
	--color-main: teal;
	--color-heading: white;
}
```

| Variable | Default | Used for |
|---|---|---|
| `--color-main` | `peru` | the components, by default |
| `--color-secondary` | `#111` | the text on a colored background |
| `--color-tertiary` | `#999` | the borders |
| `--color-blue`, `--color-success`, `--color-warn`, `--color-error` | | the other values of `color` |
| `--color-surface` | `#111` | the background of the page |
| `--color-foreground` | `#ddd` | the text |
| `--color-muted` | `--color-tertiary` | the less important text |
| `--color-heading` | `--color-main` | `h1` to `h6` |
| `--color-link` | `--color-foreground` | the links |
| `--radius-pizi` | `0.8em` | the rounded corners |

They are also Tailwind classes: `text-main`, `bg-surface`, `rounded-pizi`...

The theme also styles plain HTML: headings, paragraphs, links and lists. A Tailwind class or your own CSS wins over it.

Three animations can go on anything: `animate-tada` (once), `animate-breathe` and `animate-slide` (forever). They do not move for the people who asked their system for less motion.

## Development

With [Bun](https://bun.sh) 1.5 or later:

| Command | |
|---|---|
| `bun storybook` | shows the components, on port 6006 |
| `bun check` | checks the types |
| `bun test` | renders each component on the server |
| `bun test-storybook` | opens each story in Chrome, and checks its accessibility |
| `PROJECT=my-app bun copy` | copies `src` into `../my-app`, to try a change there before a release. Restart its dev server after |
