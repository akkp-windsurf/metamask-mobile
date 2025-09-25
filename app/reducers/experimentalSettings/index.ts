/* eslint-disable @typescript-eslint/default-param-last */

import {
  ActionType,
  SetSecurityAlertsEnabled,
} from '../../actions/experimental';

export const initialState: ExperimentalSettingsState = {
  securityAlertsEnabled: true,
};

export interface ExperimentalSettingsState {
  securityAlertsEnabled: boolean;
}

const experimentalSettingsReducer = (
  state: ExperimentalSettingsState = initialState,
  action: {
    securityAlertsEnabled?: SetSecurityAlertsEnabled;
    type: string;
  },
): ExperimentalSettingsState => {
  switch (action.type) {
    case ActionType.SET_SECURITY_ALERTS_ENABLED:
      return {
        ...state,
        securityAlertsEnabled:
          action.securityAlertsEnabled as unknown as boolean,
      };
    default:
      return state;
  }
};

export default experimentalSettingsReducer;
