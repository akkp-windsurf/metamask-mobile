/* eslint-disable @typescript-eslint/default-param-last */

export interface AlertState {
  isVisible: boolean;
  autodismiss: number | null;
  content: any;
  data: any;
}

const initialState: AlertState = {
  isVisible: false,
  autodismiss: null,
  content: null,
  data: null,
};

interface AlertAction {
  type: string;
  autodismiss?: number;
  content?: any;
  data?: any;
}

const alertReducer = (
  state: AlertState = initialState,
  action: AlertAction,
): AlertState => {
  switch (action.type) {
    case 'SHOW_ALERT':
      return {
        ...state,
        isVisible: true,
        autodismiss: action.autodismiss || null,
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
export default alertReducer;
