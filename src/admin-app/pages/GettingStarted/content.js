/**
 * Getting Started content: tutorials, FAQ, releases and shortcode examples.
 *
 * Tutorial text between ** ** is a label on screen and is shown as a UI chip,
 * so keep those words in step with the testimonial editor, Builder and Settings.
 */
import { __ } from '@wordpress/i18n';

import data from '../../data';
import {
	BuilderArt,
	CategoryArt,
	PlaceArt,
	SettingsArt,
	StyleArt,
	TestimonialArt,
	TroubleArt,
} from './art';

/**
 * Tutorials the current user can follow.
 *
 * @return {Array} Tutorials.
 */
export const getTutorials = () => {
	const { links, user } = data;

	const tutorials = [
		{
			id: 'add-testimonial',
			icon: 'quote',
			minutes: 3,
			title: __(
				'Add your first testimonial',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Turn what a client said into a testimonial card with their name, photo and rating.',
				'ultimate-3d-testimonial-slider'
			),
			art: <TestimonialArt />,
			steps: [
				[
					__( 'Open the editor', 'ultimate-3d-testimonial-slider' ),
					__(
						'Go to **Ultimate 3D Testimonial Slider → Add Post**.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Name and quote', 'ultimate-3d-testimonial-slider' ),
					__(
						'Use the client’s name as the **Title**, e.g. "Jane Cooper", and what they said as the content. Keep it short; the excerpt length in Settings trims long ones.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Add a photo', 'ultimate-3d-testimonial-slider' ),
					__(
						'Set the **Client Featured Image**. A square image of at least 160 × 160 px looks best, since it is shown as a circle. Without one, a quote icon is shown.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Position and rating',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'In the **Client Additional** box below the editor, enter the **Position & Company Name**, e.g. "CEO, Acme Inc.", and pick a **Star rating** if you like.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Publish', 'ultimate-3d-testimonial-slider' ),
					__(
						'Click **Publish**. Only published testimonials are shown on your site.',
						'ultimate-3d-testimonial-slider'
					),
				],
			],
			tip: __(
				'To change the order, set Order in the Page Attributes box of each testimonial. Lower numbers come first.',
				'ultimate-3d-testimonial-slider'
			),
			action: {
				label: __(
					'Add Testimonial',
					'ultimate-3d-testimonial-slider'
				),
				href: links.newTestimonial,
			},
		},
		{
			id: 'categories',
			icon: 'tag',
			minutes: 2,
			title: __(
				'Group testimonials with categories',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Show different testimonials in different places, like "Web Design" clients on one page and "SEO" clients on another.',
				'ultimate-3d-testimonial-slider'
			),
			art: <CategoryArt />,
			steps: [
				[
					__( 'Create a category', 'ultimate-3d-testimonial-slider' ),
					__(
						'Add categories under **Category** in the plugin menu, or tick them in the Category box while editing a testimonial.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Note its slug', 'ultimate-3d-testimonial-slider' ),
					__(
						'The slug is the URL-friendly name shown on the Category screen, e.g. web-design.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Use it in the shortcode',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Add the category attribute with that slug:',
						'ultimate-3d-testimonial-slider'
					),
					'[uts category="web-design"]',
				],
			],
			tip: __(
				'In the Shortcode Builder you can pick the category from a list instead of typing the slug.',
				'ultimate-3d-testimonial-slider'
			),
			action: user.canCategories
				? {
						label: __(
							'Open Categories',
							'ultimate-3d-testimonial-slider'
						),
						href: links.categories,
					}
				: null,
		},
		{
			id: 'place',
			icon: 'page',
			minutes: 2,
			title: __(
				'Show testimonials on a page',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Everything works with one shortcode. Copy it, then paste it where you want the testimonials.',
				'ultimate-3d-testimonial-slider'
			),
			art: <PlaceArt />,
			steps: [
				[
					__(
						'Copy the shortcode',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'It shows your testimonials with your Settings:',
						'ultimate-3d-testimonial-slider'
					),
					'[uts]',
				],
				[
					__(
						'Block editor (Gutenberg)',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Click +, search for "Shortcode", add the **Shortcode** block and paste it.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Classic editor', 'ultimate-3d-testimonial-slider' ),
					__(
						'Paste it on its own line in the content.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Elementor and other page builders',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Drag in the **Shortcode** widget or element and paste it.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Sidebar or footer', 'ultimate-3d-testimonial-slider' ),
					__(
						'In **Appearance → Widgets** (or the Editor for block themes), add a Shortcode block and paste it.',
						'ultimate-3d-testimonial-slider'
					),
				],
			],
			code: "<?php echo do_shortcode( '[uts]' ); ?>",
			codeLabel: __(
				'In a theme template file (for developers):',
				'ultimate-3d-testimonial-slider'
			),
			tip: __(
				'You can use more than one [uts] on the same page. Each one works on its own, with its own options.',
				'ultimate-3d-testimonial-slider'
			),
			action: {
				label: __( 'Create a Page', 'ultimate-3d-testimonial-slider' ),
				href: links.newPage,
			},
		},
	];

	if ( user.canBuild ) {
		tutorials.push( {
			id: 'builder',
			icon: 'slides',
			minutes: 3,
			title: __(
				'Save a slider in the Shortcode Builder',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Design a slider with a live preview, save it, and reuse it anywhere with its own shortcode.',
				'ultimate-3d-testimonial-slider'
			),
			art: <BuilderArt />,
			steps: [
				[
					__(
						'Start a new slider',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Open **Shortcode Builder** and click **Add New Slider**.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Name it', 'ultimate-3d-testimonial-slider' ),
					__(
						'Enter a **Slider name**, such as "Homepage". Left as it is, the slider is named after its number.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Design it', 'ultimate-3d-testimonial-slider' ),
					__(
						'Change the layout, effect, colors or category. The preview updates as you go, and the options you changed are marked.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Save it', 'ultimate-3d-testimonial-slider' ),
					__(
						'Click **Save** to publish it, or **Save Draft** to keep it off your site for now. Then copy its shortcode.',
						'ultimate-3d-testimonial-slider'
					),
					'[uts id="5"]',
				],
			],
			tip: __(
				'Editing a saved slider updates every page that uses it. From the slider list you can also duplicate it, move it to the trash and see where it is used.',
				'ultimate-3d-testimonial-slider'
			),
			action: {
				label: __(
					'Create a Slider',
					'ultimate-3d-testimonial-slider'
				),
				route: { page: 'uts-builder', view: 'new' },
			},
		} );
	}

	if ( user.canManage ) {
		tutorials.push( {
			id: 'settings',
			icon: 'sliders',
			minutes: 2,
			title: __(
				'Set your site-wide defaults',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Choose the look every [uts] shortcode starts from.',
				'ultimate-3d-testimonial-slider'
			),
			art: <SettingsArt />,
			steps: [
				[
					__( 'Open the settings', 'ultimate-3d-testimonial-slider' ),
					__(
						'Go to **Ultimate 3D Testimonial Slider → Settings**.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Work through the tabs',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'**General** sets the layout and how many to show, **Slider** the effect, autoplay and loop, **Display** what each card shows, and **Style** the card style and colors.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Save your changes', 'ultimate-3d-testimonial-slider' ),
					__(
						'Click **Save changes**. Every [uts] without its own options uses them straight away.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Start over', 'ultimate-3d-testimonial-slider' ),
					__(
						'**Reset to defaults** puts every setting back the way it was.',
						'ultimate-3d-testimonial-slider'
					),
				],
			],
			tip: __(
				'Settings are the defaults. A saved slider overrides them, and attributes in the shortcode itself override both.',
				'ultimate-3d-testimonial-slider'
			),
			action: {
				label: __( 'Open Settings', 'ultimate-3d-testimonial-slider' ),
				route: { page: 'uts-settings' },
			},
		} );
	}

	tutorials.push(
		{
			id: 'ratings-styles',
			icon: 'star',
			minutes: 2,
			title: __(
				'Add star ratings and card styles',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Show 1 to 5 stars and pick one of 8 card designs.',
				'ultimate-3d-testimonial-slider'
			),
			art: <StyleArt />,
			steps: [
				[
					__(
						'Rate a testimonial',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Edit a testimonial and choose 1 to 5 stars under **Star rating** in the **Client Additional** box. Testimonials without a rating show no stars.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Show or hide the stars',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Turn **Show star rating** on or off on the **Display** tab, or use show_rating="false".',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__( 'Pick a card style', 'ultimate-3d-testimonial-slider' ),
					__(
						'Choose Classic, Modern, Speech bubble, Elegant, Glass, Dark, Split or Soft tint under **Card style** on the **Style** tab, or with the card_style attribute:',
						'ultimate-3d-testimonial-slider'
					),
					'[uts card_style="glass" star_color="#fde047"]',
				],
			],
			tip: __(
				'Your colors and corner radius still apply on top of every card style.',
				'ultimate-3d-testimonial-slider'
			),
			action: user.canManage
				? {
						label: __(
							'Open Settings',
							'ultimate-3d-testimonial-slider'
						),
						route: { page: 'uts-settings' },
					}
				: null,
		},
		{
			id: 'troubleshoot',
			icon: 'alert',
			minutes: 3,
			title: __(
				'Fix testimonials that don’t show',
				'ultimate-3d-testimonial-slider'
			),
			intro: __(
				'Work through these checks when the shortcode shows nothing.',
				'ultimate-3d-testimonial-slider'
			),
			art: <TroubleArt />,
			steps: [
				[
					__( 'Is it published?', 'ultimate-3d-testimonial-slider' ),
					__(
						'Only published testimonials are shown, and a saved slider must be published, not a draft.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Is the category right?',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'The category slug must match exactly, and the category must have published testimonials.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Is the shortcode in the right block?',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Use a Shortcode or Paragraph block. Inside a Code or Preformatted block it is shown as text.',
						'ultimate-3d-testimonial-slider'
					),
				],
				[
					__(
						'Is a cache in the way?',
						'ultimate-3d-testimonial-slider'
					),
					__(
						'Clear your caching plugin or hosting cache after changes, then reload the page.',
						'ultimate-3d-testimonial-slider'
					),
				],
			],
			tip: __(
				'Logged in as an editor? An unknown, draft or trashed slider ID leaves a "uts: shortcode not found" comment in the page source, so you know which one to fix.',
				'ultimate-3d-testimonial-slider'
			),
			help: true,
		}
	);

	return tutorials;
};

export const EXAMPLES = [
	[
		'[uts type="grid" grid_columns="4"]',
		__( 'A 4-column grid.', 'ultimate-3d-testimonial-slider' ),
	],
	[
		'[uts type="list" count="3"]',
		__( 'A list of the first 3.', 'ultimate-3d-testimonial-slider' ),
	],
	[
		'[uts type="ticker" ticker_duration="10"]',
		__(
			'A slow, endless scrolling row.',
			'ultimate-3d-testimonial-slider'
		),
	],
	[
		'[uts effect="fade" autoplay="true"]',
		__(
			'Fading slider that plays by itself.',
			'ultimate-3d-testimonial-slider'
		),
	],
	[
		'[uts navigation="true" pagination="false"]',
		__( 'Arrows instead of dots.', 'ultimate-3d-testimonial-slider' ),
	],
	[
		'[uts effect="cards" loop="true"]',
		__( 'Stacked cards that loop.', 'ultimate-3d-testimonial-slider' ),
	],
	[
		'[uts show_image="false" excerpt_length="0"]',
		__( 'Full text, no photos.', 'ultimate-3d-testimonial-slider' ),
	],
	[
		'[uts type="grid" card_style="modern"]',
		__(
			'Grid of modern cards with the photo beside the name.',
			'ultimate-3d-testimonial-slider'
		),
	],
	[
		'[uts card_style="glass" star_color="#fde047"]',
		__(
			'Frosted glass slider with yellow stars.',
			'ultimate-3d-testimonial-slider'
		),
	],
];

// From the FAQ in readme.txt.
export const getFaqs = () => [
	{
		q: __(
			'How do I display the testimonials on my site?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Create a slider in the Shortcode Builder and paste its shortcode, for example [uts id="5"], into any post or page. You can also use [uts] with attributes, for example [uts count="3" type="grid"]. In a theme file, use do_shortcode( \'[uts]\' ).',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'What is the Shortcode Builder?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'A page where you design a slider with a live preview: layout, effect, colors, category and more. Each saved slider gets its own shortcode. Change the slider later and every page that uses it updates. Drafts show nothing on your site until you publish them.',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'What layout types are available?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Five: slider, grid, list, masonry (cards keep their own height) and ticker (an endless scrolling row that pauses on hover).',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'How do I change the order of the testimonials?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Edit a testimonial and set Order in the Page Attributes box. Lower numbers come first.',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'Can I control how many testimonials are displayed?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Yes. Set "Testimonials to show" in the Builder or the settings, or use the count attribute: [uts count="5"] shows 5 testimonials.',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'Where can I change the slider effect, autoplay or colors?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'In Settings for every shortcode, or in the Shortcode Builder for one saved slider. You can also use the setting name as an attribute, for example [uts effect="fade" autoplay="true"].',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'Does loop work with only a few testimonials?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Yes. With only a few testimonials, the slider repeats them so it can keep going round, and the dots still show one per testimonial.',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'How do I make it match my theme?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Use the Style tab in Settings for the card style, colors and corner radius. For more, target .ucs-container and .ucs-item in your theme’s custom CSS.',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'Does it work with Elementor or WPBakery?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'Yes, the shortcode works inside most page builders that support shortcodes.',
			'ultimate-3d-testimonial-slider'
		),
	},
	{
		q: __(
			'What happens to my data when I delete the plugin?',
			'ultimate-3d-testimonial-slider'
		),
		a: __(
			'By default your settings and saved sliders are kept, so reinstalling brings them back. To remove them, turn off "Keep data when the plugin is deleted" in Settings → Advanced before deleting the plugin. Your testimonials are always kept.',
			'ultimate-3d-testimonial-slider'
		),
	},
];

// Kept in step with the changelog in readme.txt.
export const getReleases = () => [
	{
		version: '1.1.1',
		items: [
			[
				'new',
				__(
					'Step-by-step tutorials: adding testimonials, categories, placing the shortcode, the Shortcode Builder, settings, ratings and card styles, and troubleshooting.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'FAQ and What’s New tabs on this page.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'improved',
				__(
					'Redesigned Getting Started page, with tabs, your setup progress, a video tour and a live preview.',
					'ultimate-3d-testimonial-slider'
				),
			],
		],
	},
	{
		version: '1.1.0',
		items: [
			[
				'new',
				__(
					'Shortcode Builder: design sliders with a live preview, save them (or keep them as drafts) and place them with [uts id="5"]; duplicate, trash and "Where is this used?".',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Settings page for the default layout, slider effect, autoplay, loop, arrows, dots, what each card shows, columns, colors and corner radius.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Masonry and ticker layouts.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Card styles: modern, speech bubble, elegant, glass, dark, split and soft tint, next to the classic card.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Star ratings (1-5) per testimonial, with a Rating column in the testimonials list.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Slide, fade, cards, cube, flip and creative slider effects, autoplay, loop and navigation arrows.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Every setting can be overridden as a shortcode attribute.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Getting Started page with a video tutorial, a live preview, a setup checklist, a "How to use" guide and a shortcode reference.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Option to keep or remove the plugin data when the plugin is deleted.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Photo, Position & Company and Order columns in the testimonials list, a "Without photo" filter, and an Order field on testimonials.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__(
					'Multiple sliders on the same page.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'improved',
				__(
					'No autoplay or ticker scrolling for visitors who prefer reduced motion.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'improved',
				__(
					'jQuery is no longer required, and Swiper is updated to 11.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'improved',
				__(
					'CSS and JS load only on pages that use the shortcode, and admin assets only on the plugin’s screens.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'removed',
				__(
					'The old unfinished shortcode builder code.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'fix',
				__(
					'The plugin’s CSS reset no longer removes margins and padding from the rest of the page.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'fix',
				__(
					'Escaping of testimonial titles and designations; the designation is saved only by users who can edit the testimonial.',
					'ultimate-3d-testimonial-slider'
				),
			],
		],
	},
	{
		version: '1.0.1',
		items: [
			[ 'new', __( 'Categories.', 'ultimate-3d-testimonial-slider' ) ],
			[
				'new',
				__(
					'List and grid layouts.',
					'ultimate-3d-testimonial-slider'
				),
			],
			[
				'new',
				__( 'Shortcode attributes.', 'ultimate-3d-testimonial-slider' ),
			],
			[
				'improved',
				__( 'Default layout.', 'ultimate-3d-testimonial-slider' ),
			],
		],
	},
	{
		version: '1.0.0',
		items: [
			[ 'new', __( 'First release.', 'ultimate-3d-testimonial-slider' ) ],
		],
	},
];

export const getBadgeLabel = ( type ) =>
	( {
		new: __( 'New', 'ultimate-3d-testimonial-slider' ),
		improved: __( 'Improved', 'ultimate-3d-testimonial-slider' ),
		removed: __( 'Removed', 'ultimate-3d-testimonial-slider' ),
		fix: __( 'Fix', 'ultimate-3d-testimonial-slider' ),
	} )[ type ];
