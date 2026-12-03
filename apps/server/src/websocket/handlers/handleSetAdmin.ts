import type { ExtractWSRequestFrom } from "@beatsync/shared";
import { broadcastClientUpdates } from "@/utils/clientUpdates";
import { requireRoomAdmin } from "@/websocket/middlewares";
import type { HandlerFunction } from "@/websocket/types";

export const handleSetAdmin: HandlerFunction<ExtractWSRequestFrom["SET_ADMIN"]> = ({ ws, message }) => {
  const { room } = requireRoomAdmin(ws);
  room.setAdmin({
    targetClientId: message.clientId,
    isAdmin: message.isAdmin,
  });

  broadcastClientUpdates(ws.data.roomId);
};
