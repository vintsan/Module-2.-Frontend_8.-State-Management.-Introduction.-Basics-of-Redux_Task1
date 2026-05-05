import { useState, useEffect } from 'react';
import { store } from './store';

export const useSelector = (selector) => {
	const [state, setState] = useState(selector(store.getState()));

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setState(selector(store.getState()));
		});
		return unsubscribe;
	}, [selector]);

	return state;
};

export const useDispatch = () => {
	return store.dispatch.bind(store);
};
