import { createSelector } from 'reselect';
import { isMainnetByChainId } from '../../util/networks';
import { safeToChecksumAddress, areAddressesEqual } from '../../util/address';
import { lte } from '../../util/lodash';
import {
  selectChainId,
  selectEvmChainId,
} from '../../selectors/networkController';
import {
  selectAllTokens,
  selectTokens,
} from '../../selectors/tokensController';
import { selectTokenList } from '../../selectors/tokenListController';
import { selectContractBalances } from '../../selectors/tokenBalancesController';
import { getSwapsLiveness } from './utils';
import { FeatureFlags } from '@metamask/swaps-controller/dist/types';
import { allowedTestnetChainIds } from '../../components/UI/Swaps/utils';
import { NETWORKS_CHAIN_ID } from '../../constants/network';
import { selectSelectedInternalAccountAddress } from '../../selectors/accountsController';
import { CHAIN_ID_TO_NAME_MAP } from '@metamask/swaps-controller/dist/constants';
import { invert, omit } from 'lodash';
import { createDeepEqualSelector } from '../../selectors/util';
import { toHex } from '@metamask/controller-utils';
import { SolScope } from '@metamask/keyring-api';

// If we are in dev and on a testnet, just use mainnet feature flags,
// since we don't have feature flags for testnets in the API
export const getFeatureFlagChainId = (chainId: unknown) =>
  typeof __DEV__ !== 'undefined' &&
  __DEV__ &&
  allowedTestnetChainIds.includes(chainId as `0x${string}`)
    ? NETWORKS_CHAIN_ID.MAINNET
    : chainId;

// * Constants
export const SWAPS_SET_LIVENESS = 'SWAPS_SET_LIVENESS';
export const SWAPS_SET_HAS_ONBOARDED = 'SWAPS_SET_HAS_ONBOARDED';
const MAX_TOKENS_WITH_BALANCE = 5;

// * Action Creator
export const setSwapsLiveness = (chainId: unknown, featureFlags: unknown) => ({
  type: SWAPS_SET_LIVENESS,
  payload: { chainId, featureFlags },
});
export const setSwapsHasOnboarded = (hasOnboarded: unknown) => ({
  type: SWAPS_SET_HAS_ONBOARDED,
  payload: hasOnboarded,
});

// * Functions

/**
 * Processes and normalizes a token by removing unwanted properties
 * and ensuring consistent data types
 */
function processToken(token: unknown) {
  if (!token) return null;
  const { hasBalanceError, image, ...tokenData } = token as Record<
    string,
    unknown
  >;
  return {
    occurrences: 0,
    ...tokenData,
    decimals: Number((tokenData as Record<string, unknown>).decimals),
    address: (
      (tokenData as Record<string, unknown>).address as string
    ).toLowerCase(),
  };
}

/**
 * Combines tokens from multiple sources with deduplication
 * Maintains first-occurrence-wins behavior
 */
function combineTokens(tokenSources: unknown) {
  const tokenMap = new Map();

  for (const tokens of tokenSources as unknown[]) {
    if (!tokens || !Array.isArray(tokens)) continue;

    for (const token of tokens) {
      const processedToken = processToken(token);
      if (processedToken && !tokenMap.has(processedToken.address)) {
        tokenMap.set(processedToken.address, processedToken);
      }
    }
  }

  return Array.from(tokenMap.values());
}

function addMetadata(chainId: unknown, tokens: unknown, tokenList: unknown) {
  if (!isMainnetByChainId(chainId)) {
    return tokens;
  }
  return (tokens as unknown[]).map((token: unknown) => {
    const tokenMetadata = (tokenList as Record<string, unknown>)[
      safeToChecksumAddress(
        (token as Record<string, unknown>).address as string,
      ) || ''
    ];
    if (tokenMetadata) {
      return {
        ...(token as Record<string, unknown>),
        name: (tokenMetadata as Record<string, unknown>).name,
      };
    }

    return token;
  });
}

// * Selectors
const chainIdSelector = selectEvmChainId;
const swapsStateSelector = (state: unknown) =>
  (state as Record<string, unknown>).swaps;
/**
 * Returns the swaps liveness state
 */

export const swapsLivenessSelector = createSelector(
  swapsStateSelector,
  chainIdSelector,
  (swapsState, chainId) => swapsState[chainId]?.isLive || false,
);

export const swapsLivenessMultichainSelector = createSelector(
  [
    swapsStateSelector,
    (state, chainId) =>
      chainId !== undefined ? chainId : selectChainId(state),
  ],
  (swapsState, chainId) => {
    ///: BEGIN:ONLY_INCLUDE_IF(keyring-snaps)
    if (chainId === SolScope.Mainnet) {
      return true;
    }
    ///: END:ONLY_INCLUDE_IF(keyring-snaps)

    return swapsState?.[chainId]?.isLive || false;
  },
);

/**
 * Returns if smart transactions are enabled in feature flags
 */
export const swapsSmartTxFlagEnabled = createSelector(
  swapsStateSelector,
  (swapsState) => {
    const globalFlags = swapsState.featureFlags;
    const isEnabled = Boolean(globalFlags?.smartTransactions?.mobileActive);
    return isEnabled;
  },
);

/**
 * Returns the swaps feature flags
 */
export const selectSwapsChainFeatureFlags = createSelector(
  swapsStateSelector,
  (_state, transactionChainId) =>
    transactionChainId || selectEvmChainId(_state),
  (swapsState, chainId) => ({
    ...(swapsState[chainId]?.featureFlags || {}),
    smartTransactions: {
      ...(swapsState[chainId]?.featureFlags?.smartTransactions || {}),
      ...(swapsState.featureFlags?.smartTransactions || {}),
    },
  }),
);

/**
 * Returns the swaps onboarded state
 */

export const swapsHasOnboardedSelector = createSelector(
  swapsStateSelector,
  (swapsState) => swapsState.hasOnboarded,
);

const selectSwapsControllerState = (state: unknown) =>
  (
    ((state as Record<string, unknown>).engine as Record<string, unknown>)
      .backgroundState as Record<string, unknown>
  ).SwapsController;

/**
 * Returns the swaps tokens from the state
 */
export const swapsControllerTokens = (state: unknown) =>
  (
    (
      ((state as Record<string, unknown>).engine as Record<string, unknown>)
        .backgroundState as Record<string, unknown>
    ).SwapsController as Record<string, unknown>
  ).tokens;

export const selectSwapsApprovalTransaction = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.approvalTransaction,
);
export const selectSwapsQuoteValues = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.quoteValues,
);
export const selectSwapsQuotes = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.quotes,
);
export const selectSwapsAggregatorMetadata = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.aggregatorMetadata,
);
export const selectSwapsError = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.error,
);
export const selectSwapsQuoteRefreshSeconds = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.quoteRefreshSeconds,
);
export const selectSwapsUsedGasEstimate = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.usedGasEstimate,
);
export const selectSwapsUsedCustomGas = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.usedCustomGas,
);
export const selectSwapsTopAggId = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.topAggId,
);
export const selectSwapsPollingCyclesLeft = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.pollingCyclesLeft,
);
export const selectSwapsQuotesLastFetched = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.quotesLastFetched,
);
export const selectSwapsIsInPolling = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.isInPolling,
);

const swapsControllerAndUserTokens = createSelector(
  swapsControllerTokens,
  selectTokens,
  (swapsTokens, tokens) => combineTokens([swapsTokens, tokens]),
);

const swapsControllerAndUserTokensMultichain = createDeepEqualSelector(
  swapsControllerTokens,
  selectAllTokens,
  selectSelectedInternalAccountAddress,
  (swapsTokens, allTokens, currentUserAddress) => {
    // Flatten user tokens from all chains
    const userTokensFlat = [];
    if (allTokens && currentUserAddress) {
      for (const chainId in allTokens) {
        const chainTokens = (allTokens as Record<string, unknown>)[
          chainId
        ] as Record<string, unknown>;
        if (!chainTokens?.[currentUserAddress]) continue;

        const userTokensForChain = chainTokens[currentUserAddress];
        if (Array.isArray(userTokensForChain)) {
          userTokensFlat.push(...userTokensForChain);
        }
      }
    }

    return combineTokens([swapsTokens, userTokensFlat]);
  },
);

export const swapsTokensSelector = createSelector(
  chainIdSelector,
  swapsControllerAndUserTokens,
  selectTokenList,
  (chainId, tokens, tokenList) => {
    if (!tokens) {
      return [];
    }

    return addMetadata(chainId, tokens, tokenList);
  },
);

export const topAssets = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.topAssets,
);

export const selectChainCache = createSelector(
  selectSwapsControllerState,
  (swapsControllerState) => swapsControllerState.chainCache,
);

/**
 * Returns a memoized object that only has the addesses of the tokens as keys
 * and undefined as value. Useful to check if a token is supported by swaps.
 */
export const swapsTokensObjectSelector = createSelector(
  swapsControllerAndUserTokens,
  (tokens) => {
    if (!tokens || tokens.length === 0) {
      return {};
    }

    const result: Record<string, undefined> = {};
    for (const token of tokens) {
      result[(token as Record<string, unknown>).address as string] = undefined;
    }
    return result;
  },
);

/**
 * Returns a memoized object that only has the addresses cross chains of the tokens as keys
 * and undefined as value. Useful to check if a token is supported by swaps.
 */
export const swapsTokensMultiChainObjectSelector = createSelector(
  swapsControllerAndUserTokensMultichain,
  (tokens) => {
    if (!tokens || tokens.length === 0) {
      return {};
    }

    const result: Record<string, undefined> = {};
    for (const token of tokens) {
      result[(token as Record<string, unknown>).address as string] = undefined;
    }
    return result;
  },
);

/**
 * Returns an array of tokens to display by default on the selector modal
 * based on the current account's balances.
 */
export const swapsTokensWithBalanceSelector = createSelector(
  chainIdSelector,
  swapsControllerAndUserTokens,
  selectTokenList,
  selectContractBalances,
  (chainId, tokens, tokenList, balances) => {
    if (!tokens) {
      return [];
    }
    const baseTokens = tokens;
    const tokensAddressesWithBalance = Object.entries(balances)
      .filter(([, balance]) => Number(balance) !== 0)
      .sort(([, balanceA], [, balanceB]) =>
        lte(Number(balanceB), Number(balanceA)) ? -1 : 1,
      )
      .map(([address]) => address.toLowerCase());
    const tokensWithBalance = [];
    const originalTokens = [];

    for (const token of baseTokens) {
      if (tokensAddressesWithBalance.includes(token.address)) {
        tokensWithBalance.push(token);
      } else {
        originalTokens.push(token);
      }

      if (
        tokensWithBalance.length === tokensAddressesWithBalance.length &&
        tokensWithBalance.length + originalTokens.length >=
          MAX_TOKENS_WITH_BALANCE
      ) {
        break;
      }
    }

    const result = [...tokensWithBalance, ...originalTokens].slice(
      0,
      Math.max(tokensWithBalance.length, MAX_TOKENS_WITH_BALANCE),
    );
    return addMetadata(chainId, result, tokenList);
  },
);

/**
 * Returns an array of tokens to display by default on the selector modal
 * based on the current account's balances.
 */
export const swapsTopAssetsSelector = createSelector(
  chainIdSelector,
  swapsControllerAndUserTokens,
  selectTokenList,
  topAssets,
  (chainId, tokens, tokenList, topAssetsData) => {
    if (!topAssetsData || !tokens) {
      return [];
    }
    const result = topAssetsData
      .map(({ address }: { address: string }) =>
        tokens?.find((token: Record<string, unknown>) =>
          areAddressesEqual(token.address as string, address),
        ),
      )
      .filter(Boolean);
    return addMetadata(chainId, result, tokenList);
  },
);

export interface SwapsAction {
  type: string | null;
  payload?: object | null;
  [key: string]: unknown;
}

export interface SwapsFeatureFlags {
  smartTransactions?: {
    mobileActive?: boolean;
  };
  smart_transactions?: unknown;
}

export interface SwapsChainState {
  isLive: boolean;
  featureFlags?: SwapsFeatureFlags;
}

export interface SwapsState {
  isLive: boolean;
  hasOnboarded: boolean;
  featureFlags?: SwapsFeatureFlags;
  [chainId: string]:
    | SwapsChainState
    | boolean
    | SwapsFeatureFlags
    | null
    | undefined;
}

const initialState: SwapsState = {
  isLive: true,
  hasOnboarded: true,
  featureFlags: undefined,
  '0x1': {
    isLive: true,
    featureFlags: undefined,
  },
};

function swapsReducer(
  action: SwapsAction,
  state: SwapsState = initialState,
): SwapsState {
  switch (action.type) {
    case SWAPS_SET_LIVENESS: {
      const { chainId: rawChainId, featureFlags } = action.payload as {
        chainId: string;
        featureFlags: Record<string, unknown>;
      };
      const chainId = getFeatureFlagChainId(rawChainId);

      const data = (state as Record<string, unknown>)[
        chainId as string
      ] as Record<string, unknown>;

      const chainNoFlags = {
        ...data,
        featureFlags: undefined,
        isLive: false,
      };

      if (!featureFlags) {
        return {
          ...state,
          [chainId as string]: chainNoFlags,
          [rawChainId]: chainNoFlags,
          featureFlags: undefined,
        };
      }

      const newState: SwapsState = {
        ...state,
        featureFlags: {
          smart_transactions: (featureFlags as Record<string, unknown>)
            .smart_transactions as unknown,
          smartTransactions: (featureFlags as Record<string, unknown>)
            .smartTransactions as { mobileActive?: boolean },
        },
      };

      // Testnet has the same name as mainnet, but occurs later in the map,
      // so we need to omit it from the mapping, otherwise it will override 0x1
      const noTestnetChainIdToNameMap = omit(
        CHAIN_ID_TO_NAME_MAP,
        toHex('1337'),
      );
      // Invert CHAIN_ID_TO_NAME_MAP to get chain name to ID mapping
      // It will be e.g. { 'ethereum': '0x1', 'bsc': '0x38' }
      const chainNameToIdMap = invert(noTestnetChainIdToNameMap);

      // Save chain-specific feature flags for each chain
      Object.keys(featureFlags).forEach((chainName) => {
        const chainIdForName = chainNameToIdMap[chainName];

        if (
          chainIdForName &&
          (featureFlags as Record<string, unknown>)[chainName] &&
          typeof (featureFlags as Record<string, unknown>)[chainName] ===
            'object'
        ) {
          const chainFeatureFlags = (featureFlags as Record<string, unknown>)[
            chainName
          ];
          const chainLiveness = getSwapsLiveness(
            featureFlags as FeatureFlags,
            chainIdForName as `0x${string}`,
          );

          newState[chainIdForName] = {
            ...((state as Record<string, unknown>)[chainIdForName] as Record<
              string,
              unknown
            >),
            featureFlags: chainFeatureFlags as SwapsFeatureFlags,
            isLive: chainLiveness,
          };

          if (chainIdForName === chainId && rawChainId !== chainId) {
            newState[rawChainId as string] = newState[chainIdForName];
          }
        }
      });

      return newState as SwapsState;
    }
    case SWAPS_SET_HAS_ONBOARDED: {
      return {
        ...state,
        hasOnboarded: Boolean(action.payload),
      };
    }
    default: {
      return state;
    }
  }
}

export { initialState };
export default swapsReducer;
