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
import { initialState as legalNoticesInitialState } from '../../reducers/legalNotices';
import { initialState as collectiblesInitialState } from '../../reducers/collectibles';
import { initialState as privacyInitialState } from '../../reducers/privacy';
import { initialState as bookmarksInitialState } from '../../reducers/bookmarks';
import { initialState as browserInitialState } from '../../reducers/browser';
import { initialState as modalsInitialState } from '../../reducers/modals';
import { initialState as settingsInitialState } from '../../reducers/settings';
import { initialState as alertInitialState } from '../../reducers/alert';
import { initialState as transactionInitialState } from '../../reducers/transaction';
import { initialState as wizardInitialState } from '../../reducers/wizard';
import { initialState as notificationInitialState } from '../../reducers/notification';
import { initialState as swapsInitialState } from '../../reducers/swaps';
import { initialState as infuraAvailabilityInitialState } from '../../reducers/infuraAvailability';
import { initialState as networkOnboardedInitialState } from '../../reducers/networkSelector';
import { initialState as rpcEventsInitialState } from '../../reducers/rpcEvents';
import { initialState as accountsInitialState } from '../../reducers/accounts';
import { initialState as experimentalSettingsInitialState } from '../../reducers/experimentalSettings';
import { initialState as signatureRequestInitialState } from '../../reducers/signatureRequest';
// A cast is needed here because we use enums in some controllers, and TypeScript doesn't consider
// the string value of an enum as satisfying an enum type.
export const backgroundState: EngineState =
  initialBackgroundState as unknown as EngineState;

const initialRootState: RootState = {
  legalNotices: legalNoticesInitialState,
  collectibles: collectiblesInitialState,
  engine: { backgroundState },
  cronjobController: {
    storage: undefined,
  },
  privacy: privacyInitialState,
  bookmarks: bookmarksInitialState,
  browser: browserInitialState,
  modals: modalsInitialState,
  settings: settingsInitialState,
  alert: alertInitialState,
  transaction: transactionInitialState,
  user: userInitialState,
  wizard: wizardInitialState,
  onboarding: initialOnboardingState,
  notification: notificationInitialState,
  swaps: swapsInitialState,
  fiatOrders: initialFiatOrdersState,
  infuraAvailability: infuraAvailabilityInitialState,
  navigation: initialNavigationState,
  networkOnboarded: networkOnboardedInitialState,
  security: initialSecurityState,
  signatureRequest: signatureRequestInitialState,
  sdk: {
    connections: {},
    approvedHosts: {},
    dappConnections: {},
  },
  experimentalSettings: experimentalSettingsInitialState,
  rpcEvents: rpcEventsInitialState,
  accounts: accountsInitialState,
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
