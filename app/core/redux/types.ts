import { Store } from 'redux';
import { RootState } from '../../reducers';
import { AppAction } from '../../actions/types';

/**
 * Redux store type
 */
export type ReduxStore = Store<RootState, AppAction>;
