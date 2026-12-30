import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon } from './components/Icon'

/** The style of plain HTML, without a component */
const meta: Meta = { title: 'Typography' }

export default meta

export const Default: StoryObj = {
	render: () => <>
		<h1>Heading 1</h1>
		<h2>Heading 2</h2>
		<h3>Heading 3</h3>
		<h4>Heading 4</h4>
		<h5>Heading 5</h5>
		<h6>Heading 6</h6>
		<p>Lorem ipsum dolor sit amet, <a href="#top">a link</a> adipiscing elit. Morbi ut accumsan lorem, nec laoreet leo. Nunc pretium eu metus a placerat. Vivamus et sollicitudin sapien, in gravida dolor. Vivamus efficitur a ipsum scelerisque pulvinar.</p>
		<ul><li>One</li><li>Two</li></ul>
		<ol><li>One</li><li>Two</li></ol>
	</>
}

/** The marker is a class of Tailwind. For an icon, the list has no marker and the icon is in the line */
export const Lists: StoryObj = {
	render: () => <>
		<ul className="marker:text-main"><li>Colored bullet</li><li>Two</li></ul>
		<ul className="list-['→_'] marker:text-main"><li>Any sign</li><li>Two</li></ul>
		<ol className="list-[upper-roman]"><li>Roman numbers</li><li>Two</li></ol>
		<ol start={5}><li>Starts at 5</li><li>Two</li></ol>
		<ul role="list" className="list-none p-0">
			<li className="flex items-center gap-2"><Icon icon={faCheck} className="text-success"/>Icon</li>
			<li className="flex items-center gap-2"><Icon icon={faXmark} className="text-error"/>Two</li>
		</ul>
	</>
}
