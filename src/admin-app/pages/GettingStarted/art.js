/**
 * Decorative mini-previews for the Getting Started page. All aria-hidden.
 */
import { __ } from '@wordpress/i18n';

import Icon from './Icon';

const Stars = ( { count = 5 } ) => (
	<span className="uts-gs-art__stars">
		{ [ 1, 2, 3, 4, 5 ].map( ( n ) => (
			<Icon
				key={ n }
				name="star"
				size={ 11 }
				className={ n <= count ? 'is-on' : '' }
			/>
		) ) }
	</span>
);

const Lines = ( { short = false } ) => (
	<span className={ `uts-gs-art__lines ${ short ? 'is-short' : '' }` }>
		<i />
		<i />
	</span>
);

/**
 * The hero's 3D coverflow: five testimonial cards, the middle one in front.
 */
export const HeroCoverflow = () => (
	<div className="uts-gs-coverflow" aria-hidden="true">
		{ [ -2, -1, 0, 1, 2 ].map( ( position ) => (
			<div
				key={ position }
				className={ `uts-gs-coverflow__card is-pos-${ position + 2 }` }
			>
				<span className="uts-gs-coverflow__avatar" />
				<Stars />
				<Lines />
				<span className="uts-gs-coverflow__name" />
			</div>
		) ) }
	</div>
);

export const TestimonialArt = () => (
	<div className="uts-gs-art" aria-hidden="true">
		<div className="uts-gs-art__row">
			<span className="uts-gs-art__avatar" />
			<span className="uts-gs-art__text">
				<strong>Jane Cooper</strong>
				<small>CEO, Acme Inc.</small>
			</span>
			<Stars />
		</div>
		<Lines />
		<span className="uts-gs-art__button">
			{ __( 'Publish', 'ultimate-3d-testimonial-slider' ) }
		</span>
	</div>
);

export const CategoryArt = () => (
	<div className="uts-gs-art" aria-hidden="true">
		<div className="uts-gs-art__chips">
			<span className="is-on">
				<Icon name="check" size={ 11 } />
				Web Design
			</span>
			<span>SEO</span>
			<span>Branding</span>
		</div>
		<code className="uts-gs-art__code">
			[uts category=&quot;web-design&quot;]
		</code>
	</div>
);

export const PlaceArt = () => (
	<div className="uts-gs-art uts-gs-art--page" aria-hidden="true">
		<span className="uts-gs-art__heading" />
		<Lines short />
		<div className="uts-gs-art__slot">
			<Icon name="quote" size={ 14 } />
			<code>[uts]</code>
		</div>
		<Lines short />
	</div>
);

export const BuilderArt = () => (
	<div className="uts-gs-art" aria-hidden="true">
		<div className="uts-gs-art__field">
			<small>
				{ __( 'Slider name', 'ultimate-3d-testimonial-slider' ) }
			</small>
			<span>Homepage</span>
		</div>
		<div className="uts-gs-art__chips">
			<span className="is-on">
				{ __( 'Slider', 'ultimate-3d-testimonial-slider' ) }
			</span>
			<span>{ __( 'Grid', 'ultimate-3d-testimonial-slider' ) }</span>
			<span>{ __( 'Ticker', 'ultimate-3d-testimonial-slider' ) }</span>
		</div>
		<div className="uts-gs-art__actions">
			<code className="uts-gs-art__code">[uts id=&quot;5&quot;]</code>
			<span className="uts-gs-art__button">
				{ __( 'Save', 'ultimate-3d-testimonial-slider' ) }
			</span>
		</div>
	</div>
);

export const SettingsArt = () => (
	<div className="uts-gs-art" aria-hidden="true">
		<div className="uts-gs-art__tabs">
			<span>{ __( 'General', 'ultimate-3d-testimonial-slider' ) }</span>
			<span className="is-on">
				{ __( 'Slider', 'ultimate-3d-testimonial-slider' ) }
			</span>
			<span>{ __( 'Display', 'ultimate-3d-testimonial-slider' ) }</span>
			<span>{ __( 'Style', 'ultimate-3d-testimonial-slider' ) }</span>
		</div>
		<div className="uts-gs-art__row">
			<span className="uts-gs-art__text">
				<strong>
					{ __( 'Autoplay', 'ultimate-3d-testimonial-slider' ) }
				</strong>
			</span>
			<span className="uts-gs-art__toggle is-on">
				<i />
			</span>
		</div>
		<div className="uts-gs-art__row">
			<span className="uts-gs-art__text">
				<strong>
					{ __( 'Loop', 'ultimate-3d-testimonial-slider' ) }
				</strong>
			</span>
			<span className="uts-gs-art__toggle">
				<i />
			</span>
		</div>
	</div>
);

export const StyleArt = () => (
	<div className="uts-gs-art uts-gs-art--styles" aria-hidden="true">
		{ [ 'classic', 'glass', 'dark' ].map( ( style ) => (
			<div key={ style } className={ `uts-gs-art__mini is-${ style }` }>
				<span className="uts-gs-art__avatar" />
				<Stars count={ 'dark' === style ? 4 : 5 } />
				<Lines short />
			</div>
		) ) }
	</div>
);

export const TroubleArt = () => (
	<div className="uts-gs-art" aria-hidden="true">
		<div className="uts-gs-art__check is-ok">
			<Icon name="check" size={ 12 } />
			{ __( 'Testimonials published', 'ultimate-3d-testimonial-slider' ) }
		</div>
		<div className="uts-gs-art__check is-ok">
			<Icon name="check" size={ 12 } />
			{ __( 'Category slug matches', 'ultimate-3d-testimonial-slider' ) }
		</div>
		<div className="uts-gs-art__check is-warn">
			<Icon name="alert" size={ 12 } />
			<code>&lt;!-- uts: shortcode 5 not found --&gt;</code>
		</div>
	</div>
);
