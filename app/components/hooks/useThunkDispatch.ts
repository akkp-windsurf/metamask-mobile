import { ThunkAction as ReduxThunkAction, ThunkDispatch } from 'redux-thunk';
import { useDispatch } from 'react-redux';
import { RootState } from '../../reducers';
import { AppAction } from '../../actions/types';

export type ThunkAction = ReduxThunkAction<void, RootState, unknown, AppAction>;

function useThunkDispatch() {
  return useDispatch<ThunkDispatch<RootState, unknown, AppAction>>();
}

export default useThunkDispatch;
