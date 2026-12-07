import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmCustomerAgreement = {
  OvertureServiceConfirmCustomerAgreement: "OvertureService.ConfirmCustomerAgreement",
} as const;
export type XAmzTargetConfirmCustomerAgreement =
  | (typeof XAmzTargetConfirmCustomerAgreement)[keyof typeof XAmzTargetConfirmCustomerAgreement]
  | (string & {});

export const xAmzTargetConfirmCustomerAgreementSchema: EnumSchema<XAmzTargetConfirmCustomerAgreement> =
  s.enumOf<XAmzTargetConfirmCustomerAgreement>(XAmzTargetConfirmCustomerAgreement);
