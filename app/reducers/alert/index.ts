export interface AlertState {
  isVisible: boolean;
  autodismiss: number | null;
  content: unknown | null;
  data: unknown | null;
}

const initialState: AlertState = {
  isVisible: false,
  autodismiss: null,
  content: null,
  data: null,
};

const alertReducer = (
  action: { type: string; [key: string]: unknown },
  state: AlertState = initialState,
): AlertState => {
  switch (action.type) {
    case 'SHOW_ALERT':
      return {
        ...state,
        isVisible: true,
        autodismiss: action.autodismiss as number | null,
        content: action.content,
        data: action.data,
      };
    case 'HIDE_ALERT':
      return {
        ...state,
        isVisible: false,
        autodismiss: null,
      };
    default:
      return state;
  }
};
export { initialState };
export default alertReducer;
