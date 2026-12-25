/**
 * Link that navigates inside the admin app ( a normal link on modified clicks ).
 */
import { useApp } from '../../App';
import { isModifiedClick, routeUrl } from '../../router';

/**
 * @param {Object}  props
 * @param {Object}  props.route     Route.
 * @param {string}  props.className Classes.
 * @param {Element} props.children  Content.
 */
const AppLink = ( { route, className, children } ) => {
	const { navigate } = useApp();
	return (
		<a
			href={ routeUrl( route ) }
			className={ className }
			onClick={ ( event ) => {
				if ( isModifiedClick( event ) ) {
					return;
				}
				event.preventDefault();
				navigate( route );
			} }
		>
			{ children }
		</a>
	);
};

export default AppLink;
