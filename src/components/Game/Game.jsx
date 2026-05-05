import GameLayout from './GameLayout/GameLayout';
import Information from '../Information/Information';
import Field from '../Field/Field';
import { useDispatch } from '../../redux-helper';
import { store } from '../../store';

const WIN_PATTERNS = [
	[0, 1, 2], [3, 4, 5], [6, 7, 8],
	[0, 3, 6], [1, 4, 7], [2, 5, 8],
	[0, 4, 8], [2, 4, 6],
];

function checkWinner(field) {
	for (const pattern of WIN_PATTERNS) {
		const [a, b, c] = pattern;
		if (field[a] && field[a] === field[b] && field[a] === field[c]) {
			return field[a];
		}
	}
	return null;
}

function Game() {
	const dispatch = useDispatch();

	const handleCellClick = (index) => {
		const state = store.getState();
		const { field, currentPlayer, isGameEnded } = state;

		if (field[index] !== '' || isGameEnded) return;

		const newField = [...field];
		newField[index] = currentPlayer;

		const winner = checkWinner(newField);

		if (winner) {
			dispatch({ type: 'SET_FIELD', payload: newField });
			dispatch({ type: 'SET_IS_GAME_ENDED', payload: true });
			dispatch({ type: 'SET_IS_DRAW', payload: false });
		} else if (newField.every((cell) => cell !== '')) {
			dispatch({ type: 'SET_FIELD', payload: newField });
			dispatch({ type: 'SET_IS_GAME_ENDED', payload: true });
			dispatch({ type: 'SET_IS_DRAW', payload: true });
		} else {
			dispatch({ type: 'SET_FIELD', payload: newField });
			dispatch({ type: 'SET_CURRENT_PLAYER', payload: currentPlayer === 'X' ? '0' : 'X' });
		}
	};

	const handleRestart = () => {
		dispatch({ type: 'RESTART_GAME' });
	};

	return (
		<GameLayout onRestart={handleRestart}>
			<Information />
			<Field onCellClick={handleCellClick} />
		</GameLayout>
	);
}

export default Game;
