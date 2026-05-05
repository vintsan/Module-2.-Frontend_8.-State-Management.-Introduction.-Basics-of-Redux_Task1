import PropTypes from 'prop-types';
import styles from './InformationLayout.module.css';

function InformationLayout({ status }) {
	return <p className={styles.status}>{status}</p>;
}

InformationLayout.propTypes = {
	status: PropTypes.string.isRequired,
};

export default InformationLayout;
