import { createSelector } from 'reselect';
import { KnownCaipNamespace } from '@metamask/utils';
import { selectChainId } from '../../selectors/networkController';
import {
  selectAllNftContracts,
  selectAllNfts,
} from '../../selectors/nftController';
import { selectSelectedInternalAccountAddress } from '../../selectors/accountsController';
import { compareTokenIds } from '../../util/tokens';
import { createDeepEqualSelector } from '../../selectors/util';
import { selectEnabledNetworksByNamespace } from '../../selectors/networkEnablementController';

const favoritesSelector = (state: unknown) =>
  (state as { collectibles: { favorites: unknown } }).collectibles.favorites;

export const isNftFetchingProgressSelector = (state: unknown) =>
  (state as { collectibles: { isNftFetchingProgress: boolean } }).collectibles
    .isNftFetchingProgress;

export const collectibleContractsSelector = createSelector(
  selectSelectedInternalAccountAddress,
  selectChainId,
  selectAllNftContracts,
  (address: unknown, chainId: unknown, allNftContracts: unknown) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (allNftContracts as any)[address as string]?.[chainId as string] || [],
);

export const multichainCollectibleContractsSelector = createSelector(
  selectSelectedInternalAccountAddress,
  selectAllNftContracts,
  (address: unknown, allNftContracts: unknown) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (allNftContracts as any)[address as string] || {},
);

export const multichainCollectibleContractsByEnabledNetworksSelector =
  createDeepEqualSelector(
    selectSelectedInternalAccountAddress,
    selectAllNftContracts,
    selectEnabledNetworksByNamespace,
    (address: unknown, allNftContracts: unknown, enabledNetworks: unknown) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const addressContracts = (allNftContracts as any)[address as string];

      if (!addressContracts || Object.keys(addressContracts).length === 0) {
        return {};
      }

      const enabledNetworksForEip155 =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (enabledNetworks as any)?.[KnownCaipNamespace.Eip155] || {};

      if (
        !enabledNetworksForEip155 ||
        Object.keys(enabledNetworksForEip155).length === 0
      ) {
        return {};
      }

      const enabledChainIds = Object.keys(enabledNetworksForEip155).filter(
        (chainId) => enabledNetworksForEip155[chainId],
      );

      if (enabledChainIds.length === 0) {
        return {};
      }

      return enabledChainIds.reduce((acc: Record<string, unknown>, chainId) => {
        acc[chainId] = addressContracts[chainId] || [];
        return acc;
      }, {});
    },
  );

export const collectiblesSelector = createDeepEqualSelector(
  selectSelectedInternalAccountAddress,
  selectChainId,
  selectAllNfts,
  (address: unknown, chainId: unknown, allNfts: unknown) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (allNfts as any)[address as string]?.[chainId as string] || [],
);

export const multichainCollectiblesSelector = createDeepEqualSelector(
  selectSelectedInternalAccountAddress,
  selectAllNfts,
  (address: unknown, allNfts: unknown) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (allNfts as any)[address as string] || {},
);

export const multichainCollectiblesByEnabledNetworksSelector =
  createDeepEqualSelector(
    selectSelectedInternalAccountAddress,
    selectAllNfts,
    selectEnabledNetworksByNamespace,
    (address: unknown, allNfts: unknown, enabledNetworks: unknown) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const addressNfts = (allNfts as any)[address as string];

      if (!addressNfts || Object.keys(addressNfts).length === 0) {
        return {};
      }

      const enabledNetworksForEip155 =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (enabledNetworks as any)?.[KnownCaipNamespace.Eip155] || {};

      if (
        !enabledNetworksForEip155 ||
        Object.keys(enabledNetworksForEip155).length === 0
      ) {
        return {};
      }

      const enabledChainIds = Object.keys(enabledNetworksForEip155).filter(
        (chainId) => enabledNetworksForEip155[chainId],
      );

      if (enabledChainIds.length === 0) {
        return {};
      }

      const enabledChainIdsSet = new Set(enabledChainIds);

      return Object.keys(addressNfts)
        .filter((chainId) => enabledChainIdsSet.has(chainId))
        .reduce((acc: Record<string, unknown>, chainId) => {
          acc[chainId] = addressNfts[chainId];
          return acc;
        }, {});
    },
  );

export const favoritesCollectiblesSelector = createSelector(
  selectSelectedInternalAccountAddress,
  selectChainId,
  favoritesSelector,
  (address: unknown, chainId: unknown, favorites: unknown) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (favorites as any)[address as string]?.[chainId as string] || [],
);

export const isCollectibleInFavoritesSelector = createSelector(
  favoritesCollectiblesSelector,
  (_state: unknown, collectible: unknown) => collectible,
  (favoriteCollectibles: unknown, collectible: unknown) =>
    Boolean(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (favoriteCollectibles as any[]).find(
        ({ tokenId, address }: { tokenId: unknown; address: unknown }) =>
          // TO DO: Remove after moving favorites to controllers.
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          compareTokenIds(tokenId as string, (collectible as any).tokenId) &&
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          address === (collectible as any).address,
      ),
    ),
);

const getFavoritesCollectibles = (
  favoriteCollectibles: unknown,
  selectedAddress: unknown,
  chainId: unknown,
) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (favoriteCollectibles as any)[selectedAddress as string]?.[
    chainId as string
  ] || [];

export const ADD_FAVORITE_COLLECTIBLE = 'ADD_FAVORITE_COLLECTIBLE';
export const REMOVE_FAVORITE_COLLECTIBLE = 'REMOVE_FAVORITE_COLLECTIBLE';
export const SHOW_NFT_FETCHING_LOADER = 'SHOW_NFT_FETCHING_LOADER';
export const HIDE_NFT_FETCHING_LOADER = 'HIDE_NFT_FETCHING_LOADER';

export interface FavoriteCollectible {
  tokenId: string;
  address: string;
}

export interface CollectiblesState {
  favorites: Record<string, Record<string, FavoriteCollectible[]>>;
  isNftFetchingProgress: boolean;
}

const initialState: CollectiblesState = {
  favorites: {},
  isNftFetchingProgress: false,
};

const collectiblesFavoritesReducer = (
  action: { type: string; [key: string]: unknown },
  state: CollectiblesState = initialState,
): CollectiblesState => {
  switch (action.type) {
    case ADD_FAVORITE_COLLECTIBLE: {
      const { selectedAddress, chainId, collectible } = action as unknown as {
        selectedAddress: string;
        chainId: string;
        collectible: unknown;
      };
      const collectibles = getFavoritesCollectibles(
        state.favorites,
        selectedAddress,
        chainId,
      );
      collectibles.push({
        tokenId: (collectible as { tokenId: string }).tokenId,
        address: (collectible as { address: string }).address,
      });
      const selectedAddressCollectibles =
        state.favorites[selectedAddress as string] || [];
      return {
        ...state,
        favorites: {
          ...state.favorites,
          [selectedAddress as string]: {
            ...selectedAddressCollectibles,
            [chainId as string]: collectibles.slice(),
          },
        },
      };
    }
    case REMOVE_FAVORITE_COLLECTIBLE: {
      const { selectedAddress, chainId, collectible } = action as unknown as {
        selectedAddress: string;
        chainId: string;
        collectible: unknown;
      };
      const collectibles = getFavoritesCollectibles(
        state.favorites,
        selectedAddress,
        chainId,
      );
      const indexToRemove = collectibles.findIndex(
        ({ tokenId, address }: { tokenId: unknown; address: unknown }) =>
          // TO DO: Remove after moving favorites to controllers.
          compareTokenIds(
            tokenId as string,
            (collectible as { tokenId: unknown }).tokenId as string,
          ) && address === (collectible as { address: unknown }).address,
      );
      collectibles.splice(indexToRemove, 1);
      const selectedAddressCollectibles =
        state.favorites[selectedAddress as string] || [];
      return {
        ...state,
        favorites: {
          ...state.favorites,
          [selectedAddress as string]: {
            ...selectedAddressCollectibles,
            [chainId as string]: collectibles.slice(),
          },
        },
      };
    }
    case SHOW_NFT_FETCHING_LOADER: {
      return {
        ...state,
        isNftFetchingProgress: true,
      };
    }
    case HIDE_NFT_FETCHING_LOADER: {
      return {
        ...state,
        isNftFetchingProgress: false,
      };
    }
    default: {
      return state;
    }
  }
};

export const showNftFetchingLoadingIndicator = () => ({
  type: SHOW_NFT_FETCHING_LOADER,
});

export const hideNftFetchingLoadingIndicator = () => ({
  type: HIDE_NFT_FETCHING_LOADER,
});

export { initialState };
export default collectiblesFavoritesReducer;
