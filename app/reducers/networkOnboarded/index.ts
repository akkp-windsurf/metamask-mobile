/* eslint-disable @typescript-eslint/default-param-last */

export interface NetworkOnboardedState {
  networkOnboardedState: Record<string, boolean>;
}

const initialState: NetworkOnboardedState = {
  networkOnboardedState: {},
};

interface NetworkOnboardedAction {
  type: string;
  networkType?: string;
}

const networkOnboardedReducer = (
  state: NetworkOnboardedState = initialState,
  action: NetworkOnboardedAction,
): NetworkOnboardedState => {
  switch (action.type) {
    case 'SET_NETWORK_ONBOARDED':
      return {
        ...state,
        networkOnboardedState: {
          ...state.networkOnboardedState,
          [action.networkType!]: true,
        },
      };
    default:
      return state;
  }
};

export default networkOnboardedReducer;
