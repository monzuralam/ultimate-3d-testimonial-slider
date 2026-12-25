/**
 * Small stroke icons ( 24x24 grid ) for the Getting Started page.
 */
const PATHS = {
	arrowRight: (
		<>
			<path d="M5 12h14" />
			<path d="m13 6 6 6-6 6" />
		</>
	),
	arrowUpRight: (
		<>
			<path d="M7 17 17 7" />
			<path d="M8 7h9v9" />
		</>
	),
	chevronDown: <path d="m6 9 6 6 6-6" />,
	check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
	plus: (
		<>
			<path d="M12 5v14" />
			<path d="M5 12h14" />
		</>
	),
	quote: (
		<>
			<path d="M10 7H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 1-3 3" />
			<path d="M20 7h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 1-3 3" />
		</>
	),
	tag: (
		<>
			<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" />
			<circle cx="8" cy="8" r="1.5" />
		</>
	),
	page: (
		<>
			<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
			<path d="M14 3v5h5" />
			<path d="M9 13h6M9 17h4" />
		</>
	),
	slides: (
		<>
			<rect x="6" y="5" width="12" height="14" rx="2" />
			<path d="M3 8v8M21 8v8" />
		</>
	),
	sliders: (
		<>
			<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
			<circle cx="16" cy="6" r="2" />
			<circle cx="10" cy="12" r="2" />
			<circle cx="18" cy="18" r="2" />
		</>
	),
	star: (
		<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
	),
	code: (
		<>
			<path d="m8 7-5 5 5 5" />
			<path d="m16 7 5 5-5 5" />
		</>
	),
	book: (
		<>
			<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
			<path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
		</>
	),
	video: (
		<>
			<rect x="2.5" y="5" width="19" height="14" rx="3" />
			<path d="m10 9 5 3-5 3z" />
		</>
	),
	lifeBuoy: (
		<>
			<circle cx="12" cy="12" r="9" />
			<circle cx="12" cy="12" r="3.5" />
			<path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
		</>
	),
	question: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" />
			<path d="M12 17h.01" />
		</>
	),
	compass: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="m15.5 8.5-2 5-5 2 2-5z" />
		</>
	),
	rocket: (
		<>
			<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
			<path d="M9 15 6 12c1.5-4 5-9 13-9 0 8-5 11.5-9 13z" />
			<circle cx="14.5" cy="9.5" r="1.5" />
		</>
	),
	graduation: (
		<>
			<path d="m2 9 10-5 10 5-10 5z" />
			<path d="M6 11v5c2 2 10 2 12 0v-5" />
			<path d="M22 9v6" />
		</>
	),
	clock: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 2" />
		</>
	),
	bulb: (
		<>
			<path d="M9 18h6M10 21h4" />
			<path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
		</>
	),
	alert: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7.5v5.5M12 16.5h.01" />
		</>
	),
	eye: (
		<>
			<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
			<circle cx="12" cy="12" r="3" />
		</>
	),
	github: (
		<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
	),
};

/**
 * @param {Object} props
 * @param {string} props.name      Icon name.
 * @param {number} props.size      Size in px.
 * @param {string} props.className Extra classes.
 */
const Icon = ( { name, size = 18, className = '' } ) => (
	<svg
		className={ `uts-gs-icon ${ className }` }
		width={ size }
		height={ size }
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.8"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		focusable="false"
	>
		{ PATHS[ name ] }
	</svg>
);

export default Icon;
