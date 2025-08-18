import { InteractionManager } from 'react-native';
import { toggleInfoNetworkModal } from '../../../actions/modals';
import { Dispatch } from 'redux';
import { RootAction } from '../../../reducers';

export const handleNetworkSwitch = (
  dispatch: Dispatch<RootAction>,
  networkOnboarded: boolean,
  isOnBridgeRoute: boolean,
) => {
  if (!networkOnboarded && !isOnBridgeRoute) {
    InteractionManager.runAfterInteractions(() => {
      dispatch(toggleInfoNetworkModal(true));
    });
  }
};
