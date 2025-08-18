import { type Action } from 'redux';
import { Bookmark } from '../../reducers/bookmarks/types';

export enum BookmarksActionType {
  ADD_BOOKMARK = 'ADD_BOOKMARK',
  REMOVE_BOOKMARK = 'REMOVE_BOOKMARK',
}

export type AddBookmarkAction = Action<BookmarksActionType.ADD_BOOKMARK> & {
  bookmark: Bookmark;
};

export type RemoveBookmarkAction = Action<BookmarksActionType.REMOVE_BOOKMARK> & {
  bookmark: Bookmark;
};

export type BookmarksAction = AddBookmarkAction | RemoveBookmarkAction;
