import type { RootState } from '../../reducers';
import type { EngineState } from '../../core/Engine';
import { initialState as initialFiatOrdersState } from '../../reducers/fiatOrders';
import { initialState as initialSecurityState } from '../../reducers/security';
import { initialState as initialInpageProvider } from '../../core/redux/slices/inpageProvider';
import { initialState as confirmationMetrics } from '../../core/redux/slices/confirmationMetrics';
import { initialState as originThrottling } from '../../core/redux/slices/originThrottling';
import { initialState as initialBridgeState } from '../../core/redux/slices/bridge';
import { initialState as initialCardState } from '../../core/redux/slices/card';
import initialBackgroundState from './initial-background-state.json';
import { userInitialState } from '../../reducers/user';
import { initialNavigationState } from '../../reducers/navigation';
import { initialOnboardingState } from '../../reducers/onboarding';
import { initialState as initialPerformanceState } from '../../core/redux/slices/performance';
import { isTest } from './utils';

import legalNoticesReducer from '../../reducers/legalNotices';
import collectiblesReducer from '../../reducers/collectibles';
import privacyReducer from '../../reducers/privacy';
import bookmarksReducer from '../../reducers/bookmarks';
import browserReducer from '../../reducers/browser';
import modalsReducer from '../../reducers/modals';
import settingsReducer from '../../reducers/settings';
import alertReducer from '../../reducers/alert';
import transactionReducer from '../../reducers/transaction';
import wizardReducer from '../../reducers/wizard';
import notificationReducer from '../../reducers/notification';
import swapsReducer from '../../reducers/swaps';
import infuraAvailabilityReducer from '../../reducers/infuraAvailability';
import networkOnboardReducer from '../../reducers/networkSelector';
import experimentalSettingsReducer from '../../reducers/experimentalSettings';
import signatureRequestReducer from '../../reducers/signatureRequest';
import rpcEventReducer from '../../reducers/rpcEvents';
import accountsReducer from '../../reducers/accounts';
// A cast is needed here because we use enums in some controllers, and TypeScript doesn't consider
// the string value of an enum as satisfying an enum type.
export const backgroundState: EngineState =
  initialBackgroundState as unknown as EngineState;

const initialRootState: RootState = {
  legalNotices: legalNoticesReducer(undefined, { type: '@@INIT' }),
  collectibles: collectiblesReducer(undefined, { type: '@@INIT' }),
  engine: { backgroundState },
  cronjobController: {
    storage: undefined,
  },
  privacy: privacyReducer(undefined, { type: '@@INIT' }),
  bookmarks: bookmarksReducer(undefined, { type: '@@INIT' }),
  browser: browserReducer(undefined, { type: '@@INIT' }),
  modals: modalsReducer(undefined, { type: '@@INIT' }),
  settings: settingsReducer(undefined, { type: '@@INIT' }),
  alert: alertReducer(undefined, { type: '@@INIT' }),
  transaction: transactionReducer(undefined, { type: '@@INIT' }),
  user: userInitialState,
  wizard: wizardReducer(undefined, { type: '@@INIT' }),
  onboarding: initialOnboardingState,
  notification: notificationReducer(undefined, { type: '@@INIT' }),
  swaps: swapsReducer(undefined, { type: '@@INIT' }),
  fiatOrders: initialFiatOrdersState,
  infuraAvailability: infuraAvailabilityReducer(undefined, { type: '@@INIT' }),
  navigation: initialNavigationState,
  networkOnboarded: networkOnboardReducer(undefined, { type: '@@INIT' }),
  security: initialSecurityState,
  signatureRequest: signatureRequestReducer(undefined, { type: '@@INIT' }),
  sdk: {
    connections: {},
    approvedHosts: {},
    dappConnections: {},
  },
  experimentalSettings: experimentalSettingsReducer(undefined, {
    type: '@@INIT',
  }),
  rpcEvents: rpcEventReducer(undefined, { type: '@@INIT' }),
  accounts: accountsReducer(undefined, { type: '@@INIT' }),
  inpageProvider: initialInpageProvider,
  confirmationMetrics,
  originThrottling,
  notifications: {},
  bridge: initialBridgeState,
  banners: {
    dismissedBanners: [],
  },
  card: initialCardState,
};

if (isTest) {
  initialRootState.performance = initialPerformanceState;
}

export default initialRootState;
