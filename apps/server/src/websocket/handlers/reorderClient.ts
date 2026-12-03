import type { ExtractWSRequestFrom } from "@beatsync/shared";
import { broadcastClientUpdates } from "@/utils/clientUpdates";
import { requireCanMutate } from "@/websocket/middlewares";
import type { HandlerFunction } from "@/websocket/types";

export const handleReorderClient: HandlerFunction<ExtractWSRequestFrom["REORDER_CLIENT"]> = ({
  ws,
  message,
  server,
}) => {
  // Handle client reordering
  const { room } = requireCanMutate(ws);

  room.reorderClients(message.clientId, server);

  // Broadcast the updated client order while respecting participant visibility.
  broadcastClientUpdates(ws.data.roomId);
};
