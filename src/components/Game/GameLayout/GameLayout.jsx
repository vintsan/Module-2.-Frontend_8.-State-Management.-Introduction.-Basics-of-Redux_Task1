import PropTypes from 'prop-types';
import styles from './GameLayout.module.css';

function GameLayout({ children, onRestart }) {
	return (
		<div className={styles.container}>
			{children}
			<button className={styles.restartButton} onClick={onRestart}>
				Начать заново
			</button>
		</div>
	);
}

GameLayout.propTypes = {
	children: PropTypes.node.isRequired,
	onRestart: PropTypes.func.isRequired,
};

export default GameLayout;
