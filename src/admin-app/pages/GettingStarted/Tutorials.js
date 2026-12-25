/**
 * Tutorials: the compact list for the Get Started tab, and the Tutorials tab
 * ( guide list on the left, the open guide on the right ).
 */
import { __, sprintf } from '@wordpress/i18n';

import CopyField from '../../components/CopyField';
import data from '../../data';
import AppLink from './AppLink';
import Icon from './Icon';
import { getTutorials } from './content';

const minutes = ( value ) =>
	sprintf(
		/* translators: %d: minutes */
		__( '%d min', 'ultimate-3d-testimonial-slider' ),
		value
	);

/**
 * Turn **label** into a UI chip.
 *
 * @param {Object} props
 * @param {string} props.text Text with ** ** markers.
 */
const Rich = ( { text } ) =>
	text.split( /\*\*(.+?)\*\*/g ).map( ( part, index ) =>
		index % 2 === 1 ? (
			<span key={ index } className="uts-gs-ui">
				{ part }
			</span>
		) : (
			part
		)
	);

/**
 * @param {Object}   props
 * @param {Function} props.openTutorial Opens a tutorial by id.
 */
export const TutorialList = ( { openTutorial } ) => (
	<div className="uts-gs-tutorial-grid">
		{ getTutorials().map( ( { id, icon, title, minutes: time }, index ) => (
			<button
				key={ id }
				type="button"
				className="uts-gs-card uts-gs-tile is-link"
				onClick={ () => openTutorial( id ) }
			>
				<span className="uts-gs-chip">
					<Icon name={ icon } />
				</span>
				<span className="uts-gs-tile__text">
					<small>
						{ sprintf(
							/* translators: %d: tutorial number */
							__(
								'Tutorial %d',
								'ultimate-3d-testimonial-slider'
							),
							index + 1
						) }
					</small>
					<strong>{ title }</strong>
					<span className="uts-gs-meta">
						<Icon name="clock" size={ 13 } />
						{ minutes( time ) }
					</span>
				</span>
				<span className="uts-gs-corner">
					<Icon name="arrowRight" size={ 14 } />
				</span>
			</button>
		) ) }
	</div>
);

/**
 * @param {Object}   props
 * @param {string}   props.guide    Open tutorial id.
 * @param {Function} props.setGuide Opens a tutorial by id.
 */
const Tutorials = ( { guide, setGuide } ) => {
	const tutorials = getTutorials();
	const index = Math.max(
		0,
		tutorials.findIndex( ( tutorial ) => tutorial.id === guide )
	);
	const current = tutorials[ index ];
	const next = tutorials[ index + 1 ];

	const open = ( id ) => {
		setGuide( id );
		const panel = document.querySelector( '.uts-gs-tutorial' );
		if ( panel && panel.getBoundingClientRect().top < 100 ) {
			window.scrollTo( {
				top: panel.getBoundingClientRect().top + window.scrollY - 120,
				behavior: 'smooth',
			} );
		}
	};

	let action = null;
	if ( current.help ) {
		action = (
			<a
				className="uts-gs-btn"
				href={ data.links.support }
				target="_blank"
				rel="noopener noreferrer"
			>
				{ __(
					'Ask on the support forum',
					'ultimate-3d-testimonial-slider'
				) }
				<Icon name="arrowUpRight" size={ 14 } />
			</a>
		);
	} else if ( current.action && current.action.route ) {
		action = (
			<AppLink route={ current.action.route } className="uts-gs-btn">
				{ current.action.label }
				<Icon name="arrowRight" size={ 14 } />
			</AppLink>
		);
	} else if ( current.action ) {
		action = (
			<a className="uts-gs-btn" href={ current.action.href }>
				{ current.action.label }
				<Icon name="arrowRight" size={ 14 } />
			</a>
		);
	}

	return (
		<section className="uts-gs-section">
			<div className="uts-gs-heading">
				<h2>
					{ __(
						'Learn the plugin, step by step',
						'ultimate-3d-testimonial-slider'
					) }
				</h2>
				<p>
					{ __(
						'Short guides from your first testimonial to a finished slider.',
						'ultimate-3d-testimonial-slider'
					) }
				</p>
			</div>

			<div className="uts-gs-tutorials">
				<nav
					className="uts-gs-card uts-gs-tutorial-nav"
					aria-label={ __(
						'Tutorials',
						'ultimate-3d-testimonial-slider'
					) }
				>
					{ tutorials.map( ( tutorial, i ) => {
						const active = tutorial.id === current.id;
						return (
							<button
								key={ tutorial.id }
								type="button"
								className={ active ? 'is-active' : '' }
								aria-current={ active ? 'step' : undefined }
								onClick={ () => open( tutorial.id ) }
							>
								<span className="uts-gs-tutorial-nav__num">
									{ i + 1 }
								</span>
								<span className="uts-gs-tutorial-nav__text">
									<strong>{ tutorial.title }</strong>
									<small>
										{ minutes( tutorial.minutes ) }
									</small>
								</span>
							</button>
						);
					} ) }
				</nav>

				<article
					className="uts-gs-card uts-gs-tutorial"
					key={ current.id }
				>
					<header className="uts-gs-tutorial__head">
						<span className="uts-gs-meta">
							{ sprintf(
								/* translators: 1: tutorial number, 2: number of tutorials */
								__(
									'Tutorial %1$d of %2$d',
									'ultimate-3d-testimonial-slider'
								),
								index + 1,
								tutorials.length
							) }
							<span aria-hidden="true">·</span>
							<Icon name="clock" size={ 13 } />
							{ minutes( current.minutes ) }
						</span>
						<h3>{ current.title }</h3>
						<p>{ current.intro }</p>
					</header>

					<div className="uts-gs-tutorial__art">{ current.art }</div>

					<ol className="uts-gs-tutorial__steps">
						{ current.steps.map( ( [ title, text, copy ], i ) => (
							<li key={ title }>
								<span className="uts-gs-tutorial__num">
									{ i + 1 }
								</span>
								<div>
									<strong>{ title }</strong>
									<p>
										<Rich text={ text } />
									</p>
									{ copy && (
										<CopyField
											value={ copy }
											className="uts:mt-2 uts:max-w-md"
										/>
									) }
								</div>
							</li>
						) ) }
					</ol>

					{ current.code && (
						<div className="uts-gs-tutorial__code">
							<p>{ current.codeLabel }</p>
							<pre>
								<code>{ current.code }</code>
							</pre>
						</div>
					) }

					{ current.tip && (
						<div className="uts-gs-tip">
							<Icon name="bulb" size={ 18 } />
							<p>
								<strong>
									{ __(
										'Tip:',
										'ultimate-3d-testimonial-slider'
									) }
								</strong>{ ' ' }
								{ current.tip }
							</p>
						</div>
					) }

					<footer className="uts-gs-tutorial__foot">
						{ action || <span /> }
						{ next && (
							<button
								type="button"
								className="uts-gs-next"
								onClick={ () => open( next.id ) }
							>
								<small>
									{ __(
										'Next tutorial',
										'ultimate-3d-testimonial-slider'
									) }
								</small>
								<span>
									{ next.title }
									<Icon name="arrowRight" size={ 14 } />
								</span>
							</button>
						) }
					</footer>
				</article>
			</div>
		</section>
	);
};

export default Tutorials;
