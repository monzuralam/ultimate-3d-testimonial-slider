/**
 * Getting Started: hero, then tabs for the overview ( setup progress, video
 * tour, live preview, tutorials, help ), step-by-step tutorials, the
 * shortcode reference, FAQ and release notes.
 *
 * The open tab and tutorial are kept in the URL ( &tab=tutorials&guide=place ).
 */
import { useEffect, useRef, useState } from '@wordpress/element';
import { __, _n, sprintf } from '@wordpress/i18n';

import CopyField from '../../components/CopyField';
import Preview from '../../components/Preview';
import VideoEmbed from '../../components/VideoEmbed';
import data from '../../data';
import { applyRoute } from '../../router';
import AppLink from './AppLink';
import Icon from './Icon';
import { HeroCoverflow } from './art';
import {
	EXAMPLES,
	getBadgeLabel,
	getFaqs,
	getReleases,
	getTutorials,
} from './content';
import Tutorials, { TutorialList } from './Tutorials';
import './getting-started.scss';

const TABS = [ 'overview', 'tutorials', 'shortcodes', 'faq', 'whats-new' ];
const PAGE = 'uts-getting-started';

const validTab = ( tab ) => ( TABS.includes( tab ) ? tab : 'overview' );
const validGuide = ( guide ) => {
	const ids = getTutorials().map( ( tutorial ) => tutorial.id );
	return ids.includes( guide ) ? guide : ids[ 0 ];
};

const formatDefault = ( value ) => {
	if ( true === value ) {
		return 'true';
	}
	if ( false === value ) {
		return 'false';
	}
	if ( '' === value || null === value || undefined === value ) {
		return '—';
	}
	return String( value );
};

const Heading = ( { title, text } ) => (
	<div className="uts-gs-heading">
		<h2>{ title }</h2>
		{ text && <p>{ text }</p> }
	</div>
);

/* ------------------------------------------------------------------ Hero */

const Hero = ( { openTutorial } ) => (
	<header className="uts-gs-hero">
		<div className="uts-gs-hero__grid" aria-hidden="true" />
		<div className="uts-gs-hero__glow" aria-hidden="true" />

		<div className="uts-gs-hero__inner">
			<span className="uts-gs-hero__hello">
				{ sprintf(
					/* translators: %s: user display name */
					__( 'Hi %s 👋', 'ultimate-3d-testimonial-slider' ),
					data.user.name
				) }
			</span>
			<h1>
				{ __(
					'Welcome to Ultimate 3D Testimonial Slider.',
					'ultimate-3d-testimonial-slider'
				) }
				<span className="uts-gs-hero__accent">
					{ __(
						'Let your happiest clients do the talking.',
						'ultimate-3d-testimonial-slider'
					) }
				</span>
			</h1>
			<p>
				{ __(
					'Turn what your clients say into a 3D slider, grid, list, masonry or ticker. Add testimonials, place one shortcode, and you’re done.',
					'ultimate-3d-testimonial-slider'
				) }
			</p>
			<div className="uts-gs-hero__actions">
				<a className="uts-gs-cta" href={ data.links.newTestimonial }>
					<Icon name="plus" />
					{ __(
						'Add Testimonial',
						'ultimate-3d-testimonial-slider'
					) }
				</a>
				<button
					type="button"
					className="uts-gs-cta-ghost"
					onClick={ () => openTutorial( getTutorials()[ 0 ].id ) }
				>
					<Icon name="graduation" />
					{ __(
						'Start a tutorial',
						'ultimate-3d-testimonial-slider'
					) }
				</button>
			</div>
		</div>

		<HeroCoverflow />
	</header>
);

/* ------------------------------------------------------------------ Tabs */

const TabNav = ( { tab, setTab } ) => {
	const items = [
		[
			'overview',
			'compass',
			__( 'Get Started', 'ultimate-3d-testimonial-slider' ),
		],
		[
			'tutorials',
			'graduation',
			__( 'Tutorials', 'ultimate-3d-testimonial-slider' ),
		],
		[
			'shortcodes',
			'code',
			__( 'Shortcodes', 'ultimate-3d-testimonial-slider' ),
		],
		[ 'faq', 'question', __( 'FAQ', 'ultimate-3d-testimonial-slider' ) ],
		[
			'whats-new',
			'rocket',
			__( 'What’s New', 'ultimate-3d-testimonial-slider' ),
		],
	];

	return (
		<div className="uts-gs-tabs-wrap">
			<div
				className="uts-gs-tabs"
				role="tablist"
				aria-label={ __(
					'Getting Started sections',
					'ultimate-3d-testimonial-slider'
				) }
			>
				{ items.map( ( [ id, icon, label ] ) => (
					<button
						key={ id }
						type="button"
						role="tab"
						id={ `uts-gs-tab-${ id }` }
						aria-selected={ tab === id }
						aria-controls="uts-gs-panel"
						className={ tab === id ? 'is-active' : '' }
						onClick={ () => setTab( id ) }
					>
						<Icon name={ icon } size={ 16 } />
						{ label }
					</button>
				) ) }
			</div>
		</div>
	);
};

/* -------------------------------------------------------------- Overview */

const Setup = () => {
	const { status, links, user } = data;
	const missing = status.published - status.with_photo;
	const savedSliders = status.shortcodes ? status.shortcodes.publish : 0;

	const items = [
		{
			done: status.published > 0,
			icon: 'quote',
			title: __(
				'Add your testimonials',
				'ultimate-3d-testimonial-slider'
			),
			text:
				status.published > 0
					? sprintf(
							/* translators: %s: number of testimonials */
							_n(
								'%s testimonial published.',
								'%s testimonials published.',
								status.published,
								'ultimate-3d-testimonial-slider'
							),
							status.published
						)
					: __(
							'Add at least one testimonial to show on your site.',
							'ultimate-3d-testimonial-slider'
						),
			href: links.newTestimonial,
			link: __( 'Add Testimonial', 'ultimate-3d-testimonial-slider' ),
		},
		{
			done: status.published > 0 && 0 === missing,
			icon: 'eye',
			title: __( 'Add client photos', 'ultimate-3d-testimonial-slider' ),
			text:
				status.published > 0
					? sprintf(
							/* translators: 1: testimonials with a photo, 2: all testimonials */
							__(
								'%1$s of %2$s testimonials have a photo. Without one, a quote icon is shown.',
								'ultimate-3d-testimonial-slider'
							),
							status.with_photo,
							status.published
						)
					: __(
							'Set a featured image on each testimonial.',
							'ultimate-3d-testimonial-slider'
						),
			href: missing > 0 ? links.withoutPhoto : links.testimonials,
			link:
				missing > 0
					? sprintf(
							/* translators: %s: number of testimonials without a photo */
							__(
								'Show the %s without a photo',
								'ultimate-3d-testimonial-slider'
							),
							missing
						)
					: __(
							'View Testimonials',
							'ultimate-3d-testimonial-slider'
						),
		},
		{
			done: !! status.settings_saved,
			icon: 'sliders',
			title: __( 'Choose your look', 'ultimate-3d-testimonial-slider' ),
			text: status.settings_saved
				? __(
						'Settings saved. You can change them at any time.',
						'ultimate-3d-testimonial-slider'
					)
				: __(
						'Pick the layout, slider effect, autoplay and colors. The defaults work too.',
						'ultimate-3d-testimonial-slider'
					),
			route: user.canManage ? { page: 'uts-settings' } : null,
			link: __( 'Open Settings', 'ultimate-3d-testimonial-slider' ),
		},
	];

	if ( user.canBuild ) {
		items.push( {
			done: savedSliders > 0,
			icon: 'slides',
			title: __(
				'Save a slider (optional)',
				'ultimate-3d-testimonial-slider'
			),
			text:
				savedSliders > 0
					? sprintf(
							/* translators: %s: number of saved sliders */
							_n(
								'%s saved slider. Use it anywhere with its [uts id] shortcode.',
								'%s saved sliders. Use them anywhere with their [uts id] shortcodes.',
								savedSliders,
								'ultimate-3d-testimonial-slider'
							),
							savedSliders
						)
					: __(
							'Save different looks (homepage, pricing page…) in the Shortcode Builder and reuse them by ID.',
							'ultimate-3d-testimonial-slider'
						),
			route:
				savedSliders > 0
					? { page: 'uts-builder' }
					: { page: 'uts-builder', view: 'new' },
			link:
				savedSliders > 0
					? __( 'Open the Builder', 'ultimate-3d-testimonial-slider' )
					: __( 'Create a Slider', 'ultimate-3d-testimonial-slider' ),
		} );
	}

	items.push( {
		done: status.page_id > 0,
		icon: 'page',
		title: __( 'Show them on a page', 'ultimate-3d-testimonial-slider' ),
		text:
			status.page_id > 0
				? sprintf(
						/* translators: %s: page title */
						__( 'Used on "%s".', 'ultimate-3d-testimonial-slider' ),
						links.usedOnTitle
					)
				: __(
						'Paste [uts] into any page. The "Show testimonials on a page" tutorial shows how.',
						'ultimate-3d-testimonial-slider'
					),
		href: status.page_id > 0 ? links.usedOn : links.newPage,
		link:
			status.page_id > 0
				? __( 'View Page', 'ultimate-3d-testimonial-slider' )
				: __( 'Create a Page', 'ultimate-3d-testimonial-slider' ),
	} );

	const done = items.filter( ( item ) => item.done ).length;
	const allDone = done === items.length;
	const percent = Math.round( ( done / items.length ) * 100 );

	return (
		<section className="uts-gs-section">
			<div className="uts-gs-card uts-gs-setup">
				<div className="uts-gs-setup__summary">
					<div
						className="uts-gs-ring"
						style={ { '--uts-gs-progress': `${ percent }%` } }
						role="progressbar"
						aria-valuemin={ 0 }
						aria-valuemax={ items.length }
						aria-valuenow={ done }
						aria-label={ __(
							'Setup progress',
							'ultimate-3d-testimonial-slider'
						) }
					>
						<span>
							<strong>{ percent }%</strong>
						</span>
					</div>
					<h2>
						{ allDone
							? __(
									'All set! Your testimonials are live.',
									'ultimate-3d-testimonial-slider'
								)
							: __(
									'Your setup',
									'ultimate-3d-testimonial-slider'
								) }
					</h2>
					<p>
						{ sprintf(
							/* translators: 1: done steps, 2: all steps */
							__(
								'%1$s of %2$s steps done, from your live site data.',
								'ultimate-3d-testimonial-slider'
							),
							done,
							items.length
						) }
					</p>
				</div>

				<ol className="uts-gs-setup__list">
					{ items.map( ( item ) => (
						<li
							key={ item.title }
							className={ item.done ? 'is-done' : '' }
						>
							<span className="uts-gs-setup__status">
								<Icon
									name={ item.done ? 'check' : item.icon }
									size={ 16 }
								/>
							</span>
							<div className="uts-gs-setup__text">
								<strong>
									{ item.title }
									{ item.done ? (
										<span className="uts-gs-done">
											{ __(
												'Done',
												'ultimate-3d-testimonial-slider'
											) }
										</span>
									) : (
										<span className="screen-reader-text">
											{ __(
												'(to do)',
												'ultimate-3d-testimonial-slider'
											) }
										</span>
									) }
								</strong>
								<span>{ item.text }</span>
							</div>
							{ item.route && (
								<AppLink
									route={ item.route }
									className={ `uts-gs-setup__action ${
										item.done ? '' : 'is-primary'
									}` }
								>
									{ item.link }
								</AppLink>
							) }
							{ item.href && (
								<a
									className={ `uts-gs-setup__action ${
										item.done ? '' : 'is-primary'
									}` }
									href={ item.href }
								>
									{ item.link }
								</a>
							) }
						</li>
					) ) }
				</ol>
			</div>
		</section>
	);
};

const VideoTour = () => (
	<section className="uts-gs-section">
		<div className="uts-gs-card uts-gs-video">
			<div className="uts-gs-video__player">
				<VideoEmbed videoId={ data.videoId } className="" />
			</div>
			<div className="uts-gs-video__text">
				<span className="uts-gs-eyebrow">
					<Icon name="video" size={ 14 } />
					{ __( 'Video tour', 'ultimate-3d-testimonial-slider' ) }
				</span>
				<h2>
					{ __(
						'See it set up in a few minutes',
						'ultimate-3d-testimonial-slider'
					) }
				</h2>
				<p>
					{ __(
						'A short walkthrough, from adding testimonials to a finished slider on your page.',
						'ultimate-3d-testimonial-slider'
					) }
				</p>
				<ul>
					{ [
						__(
							'Add testimonials with photos and ratings',
							'ultimate-3d-testimonial-slider'
						),
						__(
							'Design a slider in the Shortcode Builder',
							'ultimate-3d-testimonial-slider'
						),
						__(
							'Place it on any page with one shortcode',
							'ultimate-3d-testimonial-slider'
						),
					].map( ( item ) => (
						<li key={ item }>
							<Icon name="check" size={ 14 } />
							{ item }
						</li>
					) ) }
				</ul>
			</div>
		</div>
	</section>
);

const LAYOUTS = [
	[ 'slider', __( 'Slider', 'ultimate-3d-testimonial-slider' ) ],
	[ 'grid', __( 'Grid', 'ultimate-3d-testimonial-slider' ) ],
	[ 'list', __( 'List', 'ultimate-3d-testimonial-slider' ) ],
	[ 'masonry', __( 'Masonry', 'ultimate-3d-testimonial-slider' ) ],
	[ 'ticker', __( 'Ticker', 'ultimate-3d-testimonial-slider' ) ],
];

/** Layout tabs ( one per layout ) with arrow-key navigation ( WAI-ARIA tabs ). */
const LivePreview = () => {
	const [ layout, setLayout ] = useState( 'slider' );
	const tabs = useRef( [] );
	const hasTestimonials = data.status.published > 0;

	const onKeyDown = ( event, index ) => {
		const keys = {
			ArrowRight: 1,
			ArrowDown: 1,
			ArrowLeft: -1,
			ArrowUp: -1,
		};
		let next = null;
		if ( undefined !== keys[ event.key ] ) {
			next =
				( index + keys[ event.key ] + LAYOUTS.length ) % LAYOUTS.length;
		} else if ( 'Home' === event.key ) {
			next = 0;
		} else if ( 'End' === event.key ) {
			next = LAYOUTS.length - 1;
		}
		if ( null !== next ) {
			event.preventDefault();
			setLayout( LAYOUTS[ next ][ 0 ] );
			tabs.current[ next ].focus();
		}
	};

	return (
		<section className="uts-gs-section">
			<Heading
				title={ __(
					'Your testimonials, live',
					'ultimate-3d-testimonial-slider'
				) }
				text={ __(
					'Five layouts, shown with your current settings.',
					'ultimate-3d-testimonial-slider'
				) }
			/>
			<div className="uts-gs-card uts-gs-preview">
				{ hasTestimonials ? (
					<>
						<div
							className="uts-gs-segmented"
							role="tablist"
							aria-label={ __(
								'Preview layout',
								'ultimate-3d-testimonial-slider'
							) }
						>
							{ LAYOUTS.map( ( [ value, label ], index ) => {
								const selected = value === layout;
								return (
									<button
										key={ value }
										ref={ ( node ) =>
											( tabs.current[ index ] = node )
										}
										type="button"
										role="tab"
										id={ `uts-preview-tab-${ value }` }
										aria-selected={ selected }
										aria-controls="uts-preview-panel"
										tabIndex={ selected ? 0 : -1 }
										className={
											selected ? 'is-active' : ''
										}
										onClick={ () => setLayout( value ) }
										onKeyDown={ ( event ) =>
											onKeyDown( event, index )
										}
									>
										{ label }
									</button>
								);
							} ) }
						</div>
						<div
							id="uts-preview-panel"
							role="tabpanel"
							aria-labelledby={ `uts-preview-tab-${ layout }` }
						>
							<Preview
								attributes={ { type: layout, count: 6 } }
								delay={ 0 }
							/>
						</div>
					</>
				) : (
					<div className="uts-gs-empty">
						<span className="uts-gs-chip">
							<Icon name="quote" />
						</span>
						<p>
							{ __(
								'No testimonials yet. Add your first one to see the preview here.',
								'ultimate-3d-testimonial-slider'
							) }
						</p>
						<a
							className="uts-gs-btn"
							href={ data.links.newTestimonial }
						>
							{ __(
								'Add Testimonial',
								'ultimate-3d-testimonial-slider'
							) }
						</a>
					</div>
				) }
			</div>
		</section>
	);
};

const Help = ( { setTab } ) => {
	const cards = [
		{
			icon: 'book',
			tone: 'amber',
			title: __( 'Documentation', 'ultimate-3d-testimonial-slider' ),
			text: __(
				'Features, FAQ and the full reference on WordPress.org.',
				'ultimate-3d-testimonial-slider'
			),
			href: data.links.docs,
		},
		{
			icon: 'lifeBuoy',
			tone: 'blue',
			title: __( 'Support forum', 'ultimate-3d-testimonial-slider' ),
			text: __(
				'Ask a question. We usually reply within a few days.',
				'ultimate-3d-testimonial-slider'
			),
			href: data.links.support,
		},
		{
			icon: 'github',
			tone: 'dark',
			title: __( 'Source code', 'ultimate-3d-testimonial-slider' ),
			text: __(
				'Report bugs, suggest features or contribute on GitHub.',
				'ultimate-3d-testimonial-slider'
			),
			href: data.links.github,
		},
		{
			icon: 'question',
			tone: 'violet',
			title: __( 'Common questions', 'ultimate-3d-testimonial-slider' ),
			text: __(
				'Quick answers to what people ask most.',
				'ultimate-3d-testimonial-slider'
			),
			onClick: () => setTab( 'faq' ),
		},
	];

	return (
		<section className="uts-gs-section uts-gs-panel">
			<Heading
				title={ __(
					'Stuck? We’ve got you.',
					'ultimate-3d-testimonial-slider'
				) }
				text={ __(
					'Read it, ask it, or dig into the code, whichever is fastest.',
					'ultimate-3d-testimonial-slider'
				) }
			/>
			<div className="uts-gs-help">
				{ cards.map( ( card ) => {
					const body = (
						<>
							<span className="uts-gs-card__top">
								<span
									className={ `uts-gs-chip uts-gs-chip--${ card.tone }` }
								>
									<Icon name={ card.icon } />
								</span>
								<span className="uts-gs-corner">
									<Icon
										name={
											card.href
												? 'arrowUpRight'
												: 'arrowRight'
										}
										size={ 14 }
									/>
								</span>
							</span>
							<strong>{ card.title }</strong>
							<span>{ card.text }</span>
						</>
					);

					return card.href ? (
						<a
							key={ card.title }
							className="uts-gs-card uts-gs-help__card is-link"
							href={ card.href }
							target="_blank"
							rel="noopener noreferrer"
						>
							{ body }
							<span className="screen-reader-text">
								{ __(
									'(opens in a new tab)',
									'ultimate-3d-testimonial-slider'
								) }
							</span>
						</a>
					) : (
						<button
							key={ card.title }
							type="button"
							className="uts-gs-card uts-gs-help__card is-link"
							onClick={ card.onClick }
						>
							{ body }
						</button>
					);
				} ) }
			</div>
		</section>
	);
};

const Review = () => (
	<section className="uts-gs-review">
		<div>
			<span className="uts-gs-stars" aria-hidden="true">
				{ [ 1, 2, 3, 4, 5 ].map( ( n ) => (
					<Icon key={ n } name="star" size={ 16 } />
				) ) }
			</span>
			<strong>
				{ __(
					'Enjoying Ultimate 3D Testimonial Slider?',
					'ultimate-3d-testimonial-slider'
				) }
			</strong>
			<span>
				{ __(
					'A quick review helps other people find it, and tells us what to build next.',
					'ultimate-3d-testimonial-slider'
				) }
			</span>
		</div>
		<a
			className="uts-gs-review__btn"
			href={ data.links.review }
			target="_blank"
			rel="noopener noreferrer"
		>
			{ __( 'Leave a review', 'ultimate-3d-testimonial-slider' ) }
			<Icon name="arrowRight" size={ 14 } />
		</a>
	</section>
);

/* ------------------------------------------------------------ Shortcodes */

const Shortcodes = () => {
	const rows = [ 'id', ...Object.keys( data.attributeDocs ) ].filter(
		( key ) => 'id' === key || 'category' === key || data.schema[ key ]
	);
	const docs = {
		...data.attributeDocs,
		id: __(
			'Use a saved slider from the Shortcode Builder; other attributes still override it.',
			'ultimate-3d-testimonial-slider'
		),
	};

	const levels = [
		[
			'sliders',
			__( 'Settings', 'ultimate-3d-testimonial-slider' ),
			__(
				'The defaults for every [uts] on your site.',
				'ultimate-3d-testimonial-slider'
			),
		],
		[
			'slides',
			__( 'Saved slider', 'ultimate-3d-testimonial-slider' ),
			__(
				'A named design from the Shortcode Builder, like [uts id="5"]. Editing it updates every page that uses it.',
				'ultimate-3d-testimonial-slider'
			),
		],
		[
			'code',
			__( 'Shortcode attributes', 'ultimate-3d-testimonial-slider' ),
			__(
				'Change one slider only. Any setting works as an attribute with the same name, and it wins over everything else.',
				'ultimate-3d-testimonial-slider'
			),
		],
	];

	return (
		<>
			<section className="uts-gs-section">
				<Heading
					title={ __(
						'One shortcode, three levels of control',
						'ultimate-3d-testimonial-slider'
					) }
					text={ __(
						'Mix them freely. Each level overrides the one before it.',
						'ultimate-3d-testimonial-slider'
					) }
				/>
				<div className="uts-gs-levels">
					{ levels.map( ( [ icon, title, text ], index ) => (
						<div key={ title } className="uts-gs-card uts-gs-level">
							<span className="uts-gs-level__num">
								{ index + 1 }
							</span>
							<span className="uts-gs-chip">
								<Icon name={ icon } />
							</span>
							<strong>{ title }</strong>
							<span>{ text }</span>
						</div>
					) ) }
				</div>
				<div className="uts-gs-card uts-gs-basic">
					<div>
						<strong>
							{ __(
								'The only shortcode you need',
								'ultimate-3d-testimonial-slider'
							) }
						</strong>
						<span>
							{ __(
								'Paste it into any page, post, widget or page builder.',
								'ultimate-3d-testimonial-slider'
							) }
						</span>
					</div>
					<CopyField
						value="[uts]"
						className="uts:w-full uts:max-w-xs"
					/>
				</div>
			</section>

			<section className="uts-gs-section">
				<Heading
					title={ __(
						'Ready-made examples',
						'ultimate-3d-testimonial-slider'
					) }
					text={ __(
						'Copy one, paste it into a page, and tweak from there.',
						'ultimate-3d-testimonial-slider'
					) }
				/>
				<div className="uts-gs-examples">
					{ EXAMPLES.map( ( [ shortcode, text ] ) => (
						<div
							key={ shortcode }
							className="uts-gs-card uts-gs-example"
						>
							<CopyField value={ shortcode } />
							<span>{ text }</span>
						</div>
					) ) }
				</div>
			</section>

			<section className="uts-gs-section">
				<Heading
					title={ __(
						'Shortcode reference',
						'ultimate-3d-testimonial-slider'
					) }
					text={ __(
						'"Default" shows your current Settings value, used when the attribute is left out.',
						'ultimate-3d-testimonial-slider'
					) }
				/>
				<div className="uts-gs-card uts-gs-table">
					<table>
						<thead>
							<tr>
								<th scope="col">
									{ __(
										'Attribute',
										'ultimate-3d-testimonial-slider'
									) }
								</th>
								<th scope="col">
									{ __(
										'What it does',
										'ultimate-3d-testimonial-slider'
									) }
								</th>
								<th scope="col">
									{ __(
										'Default',
										'ultimate-3d-testimonial-slider'
									) }
								</th>
							</tr>
						</thead>
						<tbody>
							{ rows.map( ( key ) => (
								<tr key={ key }>
									<td>
										<code>{ key }</code>
									</td>
									<td>{ docs[ key ] }</td>
									<td>
										<code>
											{ formatDefault(
												'id' === key ||
													'category' === key
													? ''
													: data.settings[ key ]
											) }
										</code>
									</td>
								</tr>
							) ) }
						</tbody>
					</table>
				</div>
			</section>
		</>
	);
};

/* ------------------------------------------------------------------- FAQ */

const Faq = () => {
	const [ open, setOpen ] = useState( 0 );

	return (
		<section className="uts-gs-section uts-gs-narrow">
			<Heading
				title={ __(
					'Questions worth asking',
					'ultimate-3d-testimonial-slider'
				) }
				text={ __(
					'The answers people look for most.',
					'ultimate-3d-testimonial-slider'
				) }
			/>
			<div className="uts-gs-card uts-gs-accordion">
				{ getFaqs().map( ( { q, a }, index ) => {
					const isOpen = open === index;
					return (
						<div
							key={ q }
							className={ `uts-gs-accordion__item ${ isOpen ? 'is-open' : '' }` }
						>
							<h3>
								<button
									type="button"
									aria-expanded={ isOpen }
									aria-controls={ `uts-gs-faq-${ index }` }
									onClick={ () =>
										setOpen( isOpen ? -1 : index )
									}
								>
									{ q }
									<Icon name="chevronDown" />
								</button>
							</h3>
							<div
								id={ `uts-gs-faq-${ index }` }
								className="uts-gs-accordion__body"
								hidden={ ! isOpen }
							>
								<p>{ a }</p>
							</div>
						</div>
					);
				} ) }
			</div>
			<p className="uts-gs-after">
				{ __( 'Still stuck?', 'ultimate-3d-testimonial-slider' ) }{ ' ' }
				<a
					href={ data.links.support }
					target="_blank"
					rel="noopener noreferrer"
				>
					{ __(
						'Ask on the support forum',
						'ultimate-3d-testimonial-slider'
					) }
				</a>
			</p>
		</section>
	);
};

/* ------------------------------------------------------------ What's new */

const WhatsNew = () => (
	<section className="uts-gs-section uts-gs-narrow">
		<Heading
			title={ __( 'What’s new', 'ultimate-3d-testimonial-slider' ) }
			text={ sprintf(
				/* translators: %s: plugin version */
				__(
					'The latest releases, newest first. You are on version %s.',
					'ultimate-3d-testimonial-slider'
				),
				data.version
			) }
		/>
		<div className="uts-gs-card uts-gs-releases">
			{ getReleases().map( ( release ) => (
				<div key={ release.version } className="uts-gs-release">
					<div className="uts-gs-release__meta">
						<strong>{ release.version }</strong>
						{ release.version === data.version && (
							<span className="uts-gs-installed">
								{ __(
									'Installed',
									'ultimate-3d-testimonial-slider'
								) }
							</span>
						) }
					</div>
					<ul>
						{ release.items.map( ( [ type, text ] ) => (
							<li key={ text }>
								<span
									className={ `uts-gs-badge uts-gs-badge--${ type }` }
								>
									{ getBadgeLabel( type ) }
								</span>
								<span>{ text }</span>
							</li>
						) ) }
					</ul>
				</div>
			) ) }
		</div>
	</section>
);

/* ------------------------------------------------------------------ Page */

/**
 * @param {Object} props
 * @param {Object} props.route Current route ( page, tab, guide ).
 */
const GettingStarted = ( { route } ) => {
	const [ tab, setTab ] = useState( () => validTab( route.tab ) );
	const [ guide, setGuide ] = useState( () => validGuide( route.guide ) );

	// Follow app navigation ( header link, back/forward ).
	useEffect( () => {
		setTab( validTab( route.tab ) );
		setGuide( validGuide( route.guide ) );
	}, [ route ] );

	// Keep the tab ( and open tutorial ) in the URL without a history entry.
	useEffect( () => {
		applyRoute(
			{
				page: PAGE,
				view: 'list',
				id: 0,
				tab: 'overview' === tab ? '' : tab,
				guide: 'tutorials' === tab ? guide : '',
			},
			true
		);
	}, [ tab, guide ] );

	// Top of the panel, below the admin bar and the sticky tab bar.
	const panelTop = () => {
		const hero = document.querySelector( '.uts-gs-hero' );
		return hero
			? hero.getBoundingClientRect().bottom + window.scrollY - 80
			: 0;
	};

	const changeTab = ( next ) => {
		setTab( next );
		if ( window.scrollY > panelTop() ) {
			window.scrollTo( { top: panelTop(), behavior: 'smooth' } );
		}
	};

	// Opening a tutorial always scrolls to it, even from the hero.
	const openTutorial = ( id ) => {
		setGuide( id );
		setTab( 'tutorials' );
		window.scrollTo( { top: panelTop(), behavior: 'smooth' } );
	};

	return (
		<div className="uts-gs">
			<h1 className="screen-reader-text">
				{ __( 'Getting Started', 'ultimate-3d-testimonial-slider' ) }
			</h1>
			<Hero openTutorial={ openTutorial } />
			<TabNav tab={ tab } setTab={ changeTab } />
			<div
				id="uts-gs-panel"
				className="uts-gs-body"
				role="tabpanel"
				aria-labelledby={ `uts-gs-tab-${ tab }` }
			>
				{ 'overview' === tab && (
					<>
						<Setup />
						<VideoTour />
						<LivePreview />
						<section className="uts-gs-section">
							<Heading
								title={ __(
									'Learn the plugin, step by step',
									'ultimate-3d-testimonial-slider'
								) }
								text={ __(
									'Short tutorials that walk you through each part.',
									'ultimate-3d-testimonial-slider'
								) }
							/>
							<TutorialList openTutorial={ openTutorial } />
						</section>
						<Help setTab={ changeTab } />
						<Review />
					</>
				) }
				{ 'tutorials' === tab && (
					<Tutorials guide={ guide } setGuide={ setGuide } />
				) }
				{ 'shortcodes' === tab && <Shortcodes /> }
				{ 'faq' === tab && <Faq /> }
				{ 'whats-new' === tab && <WhatsNew /> }
			</div>
		</div>
	);
};

export default GettingStarted;
