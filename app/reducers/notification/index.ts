import { createSelector } from 'reselect';
import { NotificationTypes } from '../../util/notifications';
const { TRANSACTION, SIMPLE } = NotificationTypes;

export interface TransactionNotification {
  id: string;
  isVisible: boolean;
  autodismiss: number;
  transaction: unknown;
  status: string;
  type: 'TRANSACTION';
}

export interface SimpleNotification {
  id: string;
  isVisible: boolean;
  autodismiss: number;
  title: string;
  description: string;
  status: string;
  type: 'SIMPLE';
}

export type NotificationItem = TransactionNotification | SimpleNotification;

export interface NotificationState {
  notifications: NotificationItem[];
}

const initialState: NotificationState = {
  notifications: [],
};

export const ACTIONS = {
  HIDE_CURRENT_NOTIFICATION: 'HIDE_CURRENT_NOTIFICATION',
  HIDE_NOTIFICATION_BY_ID: 'HIDE_NOTIFICATION_BY_ID',
  MODIFY_OR_SHOW_TRANSACTION_NOTIFICATION:
    'MODIFY_OR_SHOW_TRANSACTION_NOTIFICATION',
  MODIFY_OR_SHOW_SIMPLE_NOTIFICATION: 'MODIFY_OR_SHOW_SIMPLE_NOTIFICATION',
  REPLACE_NOTIFICATION_BY_ID: 'REPLACE_NOTIFICATION_BY_ID',
  REMOVE_NOTIFICATION_BY_ID: 'REMOVE_NOTIFICATION_BY_ID',
  REMOVE_CURRENT_NOTIFICATION: 'REMOVE_CURRENT_NOTIFICATION',
  REMOVE_NOT_VISIBLE_NOTIFICATIONS: 'REMOVE_NOT_VISIBLE_NOTIFICATIONS',
  SHOW_SIMPLE_NOTIFICATION: 'SHOW_SIMPLE_NOTIFICATION',
  SHOW_TRANSACTION_NOTIFICATION: 'SHOW_TRANSACTION_NOTIFICATION',
  UPDATE_NOTIFICATION_STATUS: 'UPDATE_NOTIFICATION_STATUS',
};

const enqueue = (
  notifications: NotificationItem[],
  notification: NotificationItem,
) => [...notifications, notification];
const dequeue = (notifications: NotificationItem[]) => notifications.slice(1);

export const currentNotificationSelector = createSelector(
  (
    /** @type {import('..').RootState} */
    state,
  ) => state?.notifications,
  (notifications) => notifications[0] || {},
);

const notificationReducer = (
  action: { type: string; [key: string]: unknown },
  state: NotificationState = initialState,
): NotificationState => {
  const { notifications } = state;
  switch (action.type) {
    // make current notification isVisible props false
    case ACTIONS.HIDE_CURRENT_NOTIFICATION: {
      if (notifications[0]) {
        return {
          ...state,
          notifications: [
            { ...notifications[0], isVisible: false },
            ...notifications.slice(1),
          ],
        };
      }
      return state;
    }
    case ACTIONS.HIDE_NOTIFICATION_BY_ID: {
      const index = notifications.findIndex(({ id }) => id === action.id);
      if (index === -1) {
        return state;
      }
      return {
        ...state,
        notifications: [
          ...notifications.slice(0, index),
          { ...notifications[index], isVisible: false },
          ...notifications.slice(index + 1),
        ],
      };
    }
    case ACTIONS.MODIFY_OR_SHOW_TRANSACTION_NOTIFICATION: {
      const index = notifications.findIndex(({ id }) => id === action.id);
      if (index >= 0) {
        return {
          ...state,
          notifications: [
            ...notifications.slice(0, index),
            {
              ...notifications[index],
              ...{
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                id: (action.transaction as any).id,
                isVisible: true,
                autodismiss: action.autodismiss as number,
                transaction: action.transaction,
                status: action.status as string,
                type: TRANSACTION as 'TRANSACTION',
              },
            },
            ...notifications.slice(index + 1),
          ],
        };
      }
      return {
        ...state,
        notifications: enqueue(notifications, {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          id: (action.transaction as any).id,
          isVisible: true,
          autodismiss: action.autodismiss as number,
          transaction: action.transaction,
          status: action.status as string,
          type: TRANSACTION as 'TRANSACTION',
        }),
      };
    }
    case ACTIONS.MODIFY_OR_SHOW_SIMPLE_NOTIFICATION: {
      const index = notifications.findIndex(({ id }) => id === action.id);
      if (index >= 0) {
        return {
          ...state,
          notifications: [
            ...notifications.slice(0, index),
            {
              ...notifications[index],
              ...{
                id: action.id as string,
                isVisible: true,
                autodismiss: action.autodismiss as number,
                title: action.title as string,
                description: action.description as string,
                status: action.status as string,
                type: SIMPLE as 'SIMPLE',
              },
            },
            ...notifications.slice(index + 1),
          ],
        };
      }
      return {
        ...state,
        notifications: enqueue(notifications, {
          id: action.id as string,
          isVisible: true,
          autodismiss: action.autodismiss as number,
          title: action.title as string,
          description: action.description as string,
          status: action.status as string,
          type: SIMPLE as 'SIMPLE',
        }),
      };
    }
    case ACTIONS.REPLACE_NOTIFICATION_BY_ID: {
      const index = notifications.findIndex(({ id }) => id === action.id);
      if (index === -1) {
        return state;
      }
      return {
        ...state,
        notifications: [
          ...notifications.slice(0, index),
          action.notification as NotificationItem,
          ...notifications.slice(index + 1),
        ],
      };
    }
    case ACTIONS.REMOVE_NOTIFICATION_BY_ID: {
      return {
        ...state,
        notifications: notifications.filter(({ id }) => id !== action.id),
      };
    }
    case ACTIONS.REMOVE_CURRENT_NOTIFICATION: {
      return {
        ...state,
        notifications: dequeue(notifications),
      };
    }
    case ACTIONS.SHOW_SIMPLE_NOTIFICATION: {
      return {
        ...state,
        notifications: enqueue(notifications, {
          id: action.id as string,
          isVisible: true,
          autodismiss: (action.autodismiss as number) || 5000,
          title: action.title as string,
          description: action.description as string,
          status: action.status as string,
          type: SIMPLE as 'SIMPLE',
        }),
      };
    }
    case ACTIONS.SHOW_TRANSACTION_NOTIFICATION: {
      return {
        ...state,
        notifications: enqueue(notifications, {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          id: (action.transaction as any).id,
          isVisible: true,
          autodismiss: (action.autodismiss as number) || 5000,
          transaction: action.transaction,
          status: action.status as string,
          type: TRANSACTION as 'TRANSACTION',
        }),
      };
    }
    case ACTIONS.REMOVE_NOT_VISIBLE_NOTIFICATIONS: {
      const visibleNotifications =
        notifications?.filter((notification) => notification.isVisible) || [];
      return {
        ...state,
        notifications: visibleNotifications,
      };
    }
    default:
      return state;
  }
};
export { initialState };
export default notificationReducer;
