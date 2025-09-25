import { REHYDRATE } from 'redux-persist';

export interface WizardState {
  step: number;
}

const initialState: WizardState = {
  step: 0,
};

const onboardingWizardReducer = (
  action: { type: string; [key: string]: unknown },
  state: WizardState = initialState,
): WizardState => {
  switch (action.type) {
    case REHYDRATE:
      return {
        ...initialState,
      };
    case 'SET_ONBOARDING_WIZARD_STEP':
      return {
        ...state,
        step: action.step as number,
      };
    default:
      return state;
  }
};
export { initialState };
export default onboardingWizardReducer;
