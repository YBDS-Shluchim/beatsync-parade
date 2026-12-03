import type { ExtractWSRequestFrom } from "@beatsync/shared";
import { broadcastClientUpdates } from "@/utils/clientUpdates";
import { requireRoom } from "@/websocket/middlewares";
import type { HandlerFunction } from "@/websocket/types";

export const handleSendIp: HandlerFunction<ExtractWSRequestFrom["SEND_IP"]> = ({ ws, message }) => {
  const { room } = requireRoom(ws);

  room.processIP({ ws, message });

  broadcastClientUpdates(ws.data.roomId);
};
