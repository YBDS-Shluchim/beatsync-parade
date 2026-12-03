import { HIDE_PARTICIPANTS } from "@/demo";
import { globalManager } from "@/managers/GlobalManager";
import { jsonResponse } from "@/utils/responses";

export function handleDiscover(_req: Request) {
  const rooms = globalManager.getActiveRooms();
  return jsonResponse(HIDE_PARTICIPANTS ? rooms.map((room) => ({ ...room, clients: [] })) : rooms);
}
