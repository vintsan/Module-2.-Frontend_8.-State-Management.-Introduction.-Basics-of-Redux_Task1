import FieldLayout from './FieldLayout/FieldLayout';
import { useSelector } from '../../redux-helper';

function Field({ onCellClick }) {
	const field = useSelector((state) => state.field);

	return <FieldLayout field={field} onCellClick={onCellClick} />;
}

export default Field;
