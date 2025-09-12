import { SecurityAlertResponse } from '@metamask/transaction-controller';
import { RootState } from '../../../../reducers';

export const selectSignatureSecurityAlertResponse = (
  rootState: RootState,
): SecurityAlertResponse | undefined =>
  rootState.signatureRequest?.securityAlertResponse;
