import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartBgpFailoverTest = {
  OvertureServiceStartBgpFailoverTest: "OvertureService.StartBgpFailoverTest",
} as const;
export type XAmzTargetStartBgpFailoverTest =
  | (typeof XAmzTargetStartBgpFailoverTest)[keyof typeof XAmzTargetStartBgpFailoverTest]
  | (string & {});

export const xAmzTargetStartBgpFailoverTestSchema: EnumSchema<XAmzTargetStartBgpFailoverTest> =
  s.enumOf<XAmzTargetStartBgpFailoverTest>(XAmzTargetStartBgpFailoverTest);
