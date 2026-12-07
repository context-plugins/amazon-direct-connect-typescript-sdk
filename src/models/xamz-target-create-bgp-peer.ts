import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateBgpPeer = {
  OvertureServiceCreateBgpPeer: "OvertureService.CreateBGPPeer",
} as const;
export type XAmzTargetCreateBgpPeer =
  | (typeof XAmzTargetCreateBgpPeer)[keyof typeof XAmzTargetCreateBgpPeer]
  | (string & {});

export const xAmzTargetCreateBgpPeerSchema: EnumSchema<XAmzTargetCreateBgpPeer> =
  s.enumOf<XAmzTargetCreateBgpPeer>(XAmzTargetCreateBgpPeer);
