import type { Meta, StoryObj } from '@storybook/react-vite'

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
