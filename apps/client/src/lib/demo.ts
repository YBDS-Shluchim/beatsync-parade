import { DEFAULT_ROOM_ID } from "@beatsync/shared";

export const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
export const IS_SINGLE_ROOM_MODE = process.env.NEXT_PUBLIC_SINGLE_ROOM === "1";
export const HIDE_PARTICIPANTS = process.env.NEXT_PUBLIC_HIDE_PARTICIPANTS === "1";
export const HIDE_LEFT_PANEL = process.env.NEXT_PUBLIC_HIDE_LEFT_PANEL === "1";
export const HIDE_CHAT = process.env.NEXT_PUBLIC_HIDE_CHAT === "1";
export const HIDE_SPATIAL = process.env.NEXT_PUBLIC_HIDE_SPATIAL === "1";
export const DEMO_ROOM_ID = DEFAULT_ROOM_ID;
