import { SET_TRANSACTION_SEND_FLOW_CONTEXTUAL_CHAIN_ID } from '../../actions/sendFlow';

export const initialState: NetworkOnboardState = {
  networkOnboardedState: {},
  networkState: {
    showNetworkOnboarding: false,
    nativeToken: '',
    networkType: '',
    networkUrl: '',
  },
  switchedNetwork: {
    networkUrl: '',
    networkStatus: false,
  },
  sendFlowChainId: null,
};

/**
 *
 * Network onboarding reducer
 * @returns
 */

export interface NetworkOnboardState {
  networkOnboardedState: Record<string, boolean>;
  networkState: {
    showNetworkOnboarding: boolean;
    nativeToken: string;
    networkType: string;
    networkUrl: string;
  };
  switchedNetwork: {
    networkUrl: string;
    networkStatus: boolean;
  };
  sendFlowChainId: string | null;
}

function networkOnboardReducer(
  action: {
    nativeToken?: string;
    networkType?: string;
    networkUrl?: string;
    networkStatus?: boolean;
    showNetworkOnboarding?: boolean;
    type: string;
    chainId?: string;
    payload?: unknown;
  },
  state: NetworkOnboardState = initialState,
): NetworkOnboardState {
  switch (action.type) {
    case 'SHOW_NETWORK_ONBOARDING':
      return {
        ...state,
        networkState: {
          showNetworkOnboarding: action.showNetworkOnboarding as boolean,
          nativeToken: action.nativeToken as string,
          networkType: action.networkType as string,
          networkUrl: action.networkUrl as string,
        },
      };
    case 'NETWORK_SWITCHED':
      return {
        ...state,
        switchedNetwork: {
          networkUrl: action.networkUrl as string,
          networkStatus: action.networkStatus as boolean,
        },
      };
    case 'NETWORK_ONBOARDED':
      return {
        ...state,
        networkState: {
          showNetworkOnboarding: false,
          nativeToken: '',
          networkType: '',
          networkUrl: '',
        },
        networkOnboardedState: {
          ...state.networkOnboardedState,
          [action.payload as string]: true,
        },
      };
    case SET_TRANSACTION_SEND_FLOW_CONTEXTUAL_CHAIN_ID: {
      return {
        ...state,
        sendFlowChainId: action.chainId as string | null,
      };
    }
    default:
      return state;
  }
}

export default networkOnboardReducer;
