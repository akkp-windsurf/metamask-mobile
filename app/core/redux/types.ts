import { Store } from 'redux';
import { RootState, RootAction } from '../../reducers';

/**
 * Redux store type
 */
export type ReduxStore = Store<RootState, RootAction>;
