/* eslint-disable @typescript-eslint/default-param-last */

export interface BookmarkItem {
  url: string;
  name?: string;
}

export type BookmarksState = BookmarkItem[];

interface BookmarksAction {
  type: string;
  bookmark: BookmarkItem;
}

const bookmarksReducer = (
  state: BookmarksState = [],
  action: BookmarksAction,
): BookmarksState => {
  switch (action.type) {
    case 'ADD_BOOKMARK':
      return [...state, action.bookmark];
    case 'REMOVE_BOOKMARK':
      return state.filter((item) => item.url !== action.bookmark.url);
    default:
      return state;
  }
};
export default bookmarksReducer;
