import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBgpPeer = {
  OvertureServiceDeleteBgpPeer: "OvertureService.DeleteBGPPeer",
} as const;
export type XAmzTargetDeleteBgpPeer =
  | (typeof XAmzTargetDeleteBgpPeer)[keyof typeof XAmzTargetDeleteBgpPeer]
  | (string & {});

export const xAmzTargetDeleteBgpPeerSchema: EnumSchema<XAmzTargetDeleteBgpPeer> =
  s.enumOf<XAmzTargetDeleteBgpPeer>(XAmzTargetDeleteBgpPeer);
