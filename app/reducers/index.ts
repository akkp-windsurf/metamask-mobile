import bookmarksReducer from './bookmarks';
import browserReducer from './browser';
import engineReducer from '../core/redux/slices/engine';
import privacyReducer from './privacy';
import modalsReducer from './modals';
import settingsReducer from './settings';
import alertReducer from './alert';
import transactionReducer from './transaction';
import legalNoticesReducer from './legalNotices';
import userReducer, { UserState } from './user';
import wizardReducer from './wizard';
import onboardingReducer, { OnboardingState } from './onboarding';
import fiatOrders from './fiatOrders';
import swapsReducer from './swaps';
import signatureRequestReducer from './signatureRequest';
import notificationReducer from './notification';
import infuraAvailabilityReducer from './infuraAvailability';
import collectiblesReducer from './collectibles';
import navigationReducer, { NavigationState } from './navigation';
import networkOnboardReducer from './networkSelector';
import securityReducer, { SecurityState } from './security';
import { combineReducers, Reducer } from 'redux';
import experimentalSettingsReducer from './experimentalSettings';
import { EngineState } from '../core/Engine';
import rpcEventReducer from './rpcEvents';
import accountsReducer from './accounts';
import sdkReducer from './sdk';
import inpageProviderReducer from '../core/redux/slices/inpageProvider';
import confirmationMetricsReducer from '../core/redux/slices/confirmationMetrics';
import originThrottlingReducer from '../core/redux/slices/originThrottling';
import notificationsAccountsProvider from '../core/redux/slices/notifications';
import cronjobControllerReducer from '../core/redux/slices/cronjobController';

import bannersReducer, { BannersState } from './banners';
import bridgeReducer from '../core/redux/slices/bridge';
import performanceReducer, {
  PerformanceState,
} from '../core/redux/slices/performance';
import cardReducer from '../core/redux/slices/card';
import { isTest } from '../util/test/utils';
import { SettingsState } from './settings/types';
import { BookmarksState } from './bookmarks/types';
import { BrowserState } from './browser/types';
import { UserAction } from '../actions/user/types';
import { OnboardingActionTypes } from '../actions/onboarding';
import { SettingsAction } from '../actions/settings/types';
import { BookmarksAction } from '../actions/bookmarks/types';
import { BrowserAction } from '../actions/browser/types';

/**
 * Infer state from a reducer
 *
 * @template reducer A reducer function
 */
export type StateFromReducer<reducer> = reducer extends Reducer<
  infer State,
  infer Action
>
  ? State
  : never;

export interface RootState {
  legalNotices: StateFromReducer<typeof legalNoticesReducer>;
  collectibles: StateFromReducer<typeof collectiblesReducer>;
  engine: { backgroundState: EngineState };
  privacy: StateFromReducer<typeof privacyReducer>;
  bookmarks: BookmarksState;
  browser: BrowserState;
  modals: StateFromReducer<typeof modalsReducer>;
  settings: SettingsState;
  alert: StateFromReducer<typeof alertReducer>;
  transaction: StateFromReducer<typeof transactionReducer>;
  user: UserState;
  wizard: StateFromReducer<typeof wizardReducer>;
  onboarding: OnboardingState;
  notification: StateFromReducer<typeof notificationReducer>;
  swaps: StateFromReducer<typeof swapsReducer>;
  fiatOrders: StateFromReducer<typeof fiatOrders>;
  infuraAvailability: StateFromReducer<typeof infuraAvailabilityReducer>;
  navigation: NavigationState;
  networkOnboarded: StateFromReducer<typeof networkOnboardReducer>;
  security: SecurityState;
  sdk: StateFromReducer<typeof sdkReducer>;
  experimentalSettings: StateFromReducer<typeof experimentalSettingsReducer>;
  signatureRequest: StateFromReducer<typeof signatureRequestReducer>;
  rpcEvents: StateFromReducer<typeof rpcEventReducer>;
  accounts: StateFromReducer<typeof accountsReducer>;
  inpageProvider: StateFromReducer<typeof inpageProviderReducer>;
  confirmationMetrics: StateFromReducer<typeof confirmationMetricsReducer>;
  originThrottling: StateFromReducer<typeof originThrottlingReducer>;
  notifications: StateFromReducer<typeof notificationsAccountsProvider>;
  bridge: StateFromReducer<typeof bridgeReducer>;
  banners: BannersState;
  card: StateFromReducer<typeof cardReducer>;
  performance?: PerformanceState;
  cronjobController: StateFromReducer<typeof cronjobControllerReducer>;
}

const baseReducers = {
  legalNotices: legalNoticesReducer,
  collectibles: collectiblesReducer,
  engine: engineReducer as any,
  privacy: privacyReducer,
  bookmarks: bookmarksReducer,
  browser: browserReducer,
  modals: modalsReducer,
  settings: settingsReducer,
  alert: alertReducer,
  transaction: transactionReducer,
  user: userReducer,
  wizard: wizardReducer,
  onboarding: onboardingReducer,
  notification: notificationReducer,
  signatureRequest: signatureRequestReducer,
  swaps: swapsReducer,
  fiatOrders,
  infuraAvailability: infuraAvailabilityReducer,
  navigation: navigationReducer,
  networkOnboarded: networkOnboardReducer,
  security: securityReducer,
  sdk: sdkReducer,
  experimentalSettings: experimentalSettingsReducer,
  rpcEvents: rpcEventReducer,
  accounts: accountsReducer,
  inpageProvider: inpageProviderReducer,
  originThrottling: originThrottlingReducer,
  notifications: notificationsAccountsProvider,
  bridge: bridgeReducer,
  banners: bannersReducer,
  card: cardReducer,
  confirmationMetrics: confirmationMetricsReducer,
  cronjobController: cronjobControllerReducer,
};

if (isTest) {
  // @ts-expect-error - it's expected to not exist, it should only exist in not production environments
  baseReducers.performance = performanceReducer;
}

export type RootAction = 
  | UserAction
  | OnboardingActionTypes
  | SettingsAction
  | BookmarksAction
  | BrowserAction
  | { type: string; [key: string]: any };

const rootReducer = combineReducers<RootState, RootAction>(baseReducers);

export default rootReducer;
