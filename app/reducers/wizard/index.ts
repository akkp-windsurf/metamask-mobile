import { REHYDRATE } from 'redux-persist';

export interface WizardState {
  step: number;
}

interface WizardAction {
  type: string;
  step?: number;
}

const initialState: WizardState = {
  step: 0,
};

const onboardingWizardReducer = (
  action: WizardAction,
  state: WizardState = initialState,
): WizardState => {
  switch (action.type) {
    case REHYDRATE:
      return {
        ...initialState,
      };
    case 'SET_ONBOARDING_WIZARD_STEP':
      if (action.step === undefined) return state;
      return {
        ...state,
        step: action.step,
      };
    default:
      return state;
  }
};
export default onboardingWizardReducer;
