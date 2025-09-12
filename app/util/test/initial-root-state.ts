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
  legalNotices: legalNoticesReducer(undefined, {} as never),
  collectibles: collectiblesReducer(undefined, {} as never),
  engine: { backgroundState },
  cronjobController: {
    storage: undefined,
  },
  privacy: privacyReducer(undefined, {} as never),
  bookmarks: bookmarksReducer(undefined, {} as never),
  browser: browserReducer(undefined, {} as never),
  modals: modalsReducer(undefined, {} as never),
  settings: settingsReducer(undefined, {} as never),
  alert: alertReducer(undefined, {} as never),
  transaction: transactionReducer(undefined, {} as never),
  user: userInitialState,
  wizard: wizardReducer(undefined, {} as never),
  onboarding: initialOnboardingState,
  notification: notificationReducer(undefined, {} as never),
  swaps: swapsReducer(undefined, {} as never),
  fiatOrders: initialFiatOrdersState,
  infuraAvailability: infuraAvailabilityReducer(undefined, {} as never),
  navigation: initialNavigationState,
  networkOnboarded: networkOnboardReducer(undefined, {} as never),
  security: initialSecurityState,
  signatureRequest: signatureRequestReducer(undefined, {} as never),
  sdk: {
    connections: {},
    approvedHosts: {},
    dappConnections: {},
  },
  experimentalSettings: experimentalSettingsReducer(undefined, {} as never),
  rpcEvents: rpcEventReducer(undefined, {} as never),
  accounts: accountsReducer(undefined, {} as never),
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
