import { InteractionManager } from 'react-native';
import { toggleInfoNetworkModal } from '../../../actions/modals';
import { Dispatch } from 'redux';
import { AppAction } from '../../../actions/types';

export const handleNetworkSwitch = (
  dispatch: Dispatch<AppAction>,
  networkOnboarded: boolean,
  isOnBridgeRoute: boolean,
) => {
  if (!networkOnboarded && !isOnBridgeRoute) {
    InteractionManager.runAfterInteractions(() => {
      dispatch(toggleInfoNetworkModal(true));
    });
  }
};
