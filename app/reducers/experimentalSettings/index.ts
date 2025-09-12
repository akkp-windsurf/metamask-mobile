import { ActionType } from '../../actions/experimental';

export interface ExperimentalSettingsState {
  securityAlertsEnabled: boolean;
}

const initialState: ExperimentalSettingsState = {
  securityAlertsEnabled: true,
};

interface ExperimentalSettingsAction {
  securityAlertsEnabled: boolean;
  type: string;
}

const experimentalSettingsReducer = (
  action: ExperimentalSettingsAction,
  state: ExperimentalSettingsState = initialState,
): ExperimentalSettingsState => {
  switch (action.type) {
    case ActionType.SET_SECURITY_ALERTS_ENABLED:
      return {
        ...state,
        securityAlertsEnabled: action.securityAlertsEnabled,
      };
    default:
      return state;
  }
};

export default experimentalSettingsReducer;
