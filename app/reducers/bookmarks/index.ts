export interface BookmarkItem {
  url: string;
  name: string;
}

export type BookmarksState = BookmarkItem[];

const initialState: BookmarksState = [];

const bookmarksReducer = (
  action: { type: string | null; payload?: unknown; [key: string]: unknown },
  state: BookmarksState = initialState,
): BookmarksState => {
  switch (action.type) {
    case 'ADD_BOOKMARK':
      return [...state, action.bookmark as BookmarkItem];
    case 'REMOVE_BOOKMARK':
      return state.filter(
        (item) => item.url !== (action.bookmark as BookmarkItem).url,
      );
    default:
      return state;
  }
};

export { initialState };
export default bookmarksReducer;
