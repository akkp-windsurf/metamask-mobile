import { SET_TRANSACTION_SEND_FLOW_CONTEXTUAL_CHAIN_ID } from '../../actions/sendFlow';

export interface NetworkOnboardedState {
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

export const initialState: NetworkOnboardedState = {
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

interface NetworkOnboardAction {
  nativeToken: string;
  networkType: string;
  networkUrl: string;
  networkStatus: boolean;
  showNetworkOnboarding: boolean;
  type: string;
  chainId?: string;
  payload?: string | null;
}

function networkOnboardReducer(
  state: NetworkOnboardedState = initialState,
  action: NetworkOnboardAction = {
    nativeToken: '',
    networkType: '',
    networkUrl: '',
    networkStatus: false,
    showNetworkOnboarding: false,
    type: '',
    chainId: undefined,
    payload: undefined,
  },
): NetworkOnboardedState {
  switch (action.type) {
    case 'SHOW_NETWORK_ONBOARDING':
      return {
        ...state,
        networkState: {
          showNetworkOnboarding: action.showNetworkOnboarding,
          nativeToken: action.nativeToken,
          networkType: action.networkType,
          networkUrl: action.networkUrl,
        },
      };
    case 'NETWORK_SWITCHED':
      return {
        ...state,
        switchedNetwork: {
          networkUrl: action.networkUrl,
          networkStatus: action.networkStatus,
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
        sendFlowChainId: action.chainId || null,
      };
    }
    default:
      return state;
  }
}

export default networkOnboardReducer;
