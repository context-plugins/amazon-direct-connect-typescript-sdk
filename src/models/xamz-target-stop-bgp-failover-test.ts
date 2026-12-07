import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopBgpFailoverTest = {
  OvertureServiceStopBgpFailoverTest: "OvertureService.StopBgpFailoverTest",
} as const;
export type XAmzTargetStopBgpFailoverTest =
  | (typeof XAmzTargetStopBgpFailoverTest)[keyof typeof XAmzTargetStopBgpFailoverTest]
  | (string & {});

export const xAmzTargetStopBgpFailoverTestSchema: EnumSchema<XAmzTargetStopBgpFailoverTest> =
  s.enumOf<XAmzTargetStopBgpFailoverTest>(XAmzTargetStopBgpFailoverTest);
