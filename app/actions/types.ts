import { UserAction } from './user/types';
import { NavigationAction } from './navigation/types';
import { iEventAction } from './rpcEvents';
import { iAccountActions } from './accounts';
import { Action as SecurityAction } from './security';
import { Action as SDKAction } from './sdk';
import { OnboardingActionTypes } from './onboarding';
import { SetSecurityAlertsEnabled } from './experimental';

export type SettingsAction = 
  | { type: 'SET_SEARCH_ENGINE'; searchEngine: string }
  | { type: 'SET_SHOW_HEX_DATA'; showHexData: boolean }
  | { type: 'SET_SHOW_CUSTOM_NONCE'; showCustomNonce: boolean }
  | { type: 'SET_SHOW_FIAT_ON_TESTNETS'; showFiatOnTestnets: boolean }
  | { type: 'SET_HIDE_ZERO_BALANCE_TOKENS'; hideZeroBalanceTokens: boolean }
  | { type: 'SET_LOCK_TIME'; lockTime: number }
  | { type: 'SET_PRIMARY_CURRENCY'; primaryCurrency: string }
  | { type: 'SET_USE_BLOCKIE_ICON'; useBlockieIcon: boolean }
  | { type: 'TOGGLE_BASIC_FUNCTIONALITY'; basicFunctionalityEnabled: boolean }
  | { type: 'TOGGLE_DEVICE_NOTIFICATIONS'; deviceNotificationEnabled: boolean }
  | { type: 'SET_TOKEN_SORT_CONFIG'; tokenSortConfig: any }
  | { type: 'SET_DEEP_LINK_MODAL_DISABLED'; deepLinkModalDisabled: boolean };

export type TransactionAction =
  | { type: 'RESET_TRANSACTION' }
  | { type: 'NEW_ASSET_TRANSACTION'; selectedAsset: any }
  | { type: 'PREPARE_TRANSACTION'; transaction: any }
  | { type: 'SET_TRANSACTION_OBJECT'; transaction: any }
  | { type: 'SET_TRANSACTION_ID'; transactionId: string }
  | { type: 'SET_TOKENS_TRANSACTION'; asset: any }
  | { type: 'SET_ETHER_TRANSACTION'; transaction: any }
  | { type: 'SET_TRANSACTION_VALUE'; value: string };

export type BrowserAction =
  | { type: 'ADD_TO_BROWSER_HISTORY'; url: string; name: string }
  | { type: 'ADD_TO_BROWSER_WHITELIST'; url: string }
  | { type: 'CLEAR_BROWSER_HISTORY' }
  | { type: 'CLOSE_ALL_TABS' }
  | { type: 'CREATE_NEW_TAB'; url: string; id: number }
  | { type: 'CLOSE_TAB'; id: number }
  | { type: 'SET_ACTIVE_TAB'; id: number }
  | { type: 'UPDATE_TAB'; id: number; url: string; silent?: boolean }
  | { type: 'ADD_TO_VIEWED_DAPP'; url: string };

export type ModalAction =
  | { type: 'TOGGLE_DAPP_TRANSACTION_MODAL'; show: boolean }
  | { type: 'TOGGLE_APPROVE_MODAL'; show: boolean }
  | { type: 'TOGGLE_RECEIVE_MODAL'; asset: any }
  | { type: 'TOGGLE_COLLECT_MODAL'; collectible: any }
  | { type: 'TOGGLE_NETWORK_MODAL'; show?: boolean }
  | { type: 'TOGGLE_ACCOUNT_MODAL'; show?: boolean }
  | { type: 'TOGGLE_INFURA_AVAILABILITY_MODAL'; show: boolean }
  | { type: 'TOGGLE_ACCOUNTS_MODAL'; show: boolean };

export type OnboardNetworkAction =
  | { type: 'NETWORK_ONBOARDED'; payload: string }
  | { type: 'SHOW_NETWORK_ONBOARDING'; payload: { networkUrl: string; networkType: string; nativeToken: string } };

export type SendFlowAction =
  | { type: 'SET_TRANSACTION_SEND_FLOW_CONTEXTUAL_CHAIN_ID'; chainId: string };

export type NotificationAction =
  | { type: 'SHOW_SIMPLE_NOTIFICATION'; id: string; autodismiss: boolean; title: string; description: string; status: string }
  | { type: 'HIDE_CURRENT_NOTIFICATION' }
  | { type: 'HIDE_NOTIFICATION_BY_ID'; id: string }
  | { type: 'SHOW_TRANSACTION_NOTIFICATION'; autodismiss: boolean; transaction: any; status: string }
  | { type: 'REMOVE_NOT_VISIBLE_NOTIFICATIONS' }
  | { type: 'REMOVE_NOTIFICATION_BY_ID'; id: string }
  | { type: 'REMOVE_CURRENT_NOTIFICATION' }
  | { type: 'REPLACE_NOTIFICATION_BY_ID'; notification: any; id: string }
  | { type: 'MODIFY_OR_SHOW_SIMPLE_NOTIFICATION'; autodismiss: boolean; title: string; description: string; status: string }
  | { type: 'MODIFY_OR_SHOW_TRANSACTION_NOTIFICATION'; autodismiss: boolean; transaction: any; status: string };

export type AppAction =
  | UserAction
  | NavigationAction
  | iEventAction
  | iAccountActions
  | SecurityAction
  | SDKAction
  | OnboardingActionTypes
  | SetSecurityAlertsEnabled
  | SettingsAction
  | TransactionAction
  | BrowserAction
  | ModalAction
  | OnboardNetworkAction
  | SendFlowAction
  | NotificationAction;
