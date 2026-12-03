import { HIDE_PARTICIPANTS } from "@/demo";
import { globalManager } from "@/managers/GlobalManager";
import type { ClientDataType, WSBroadcastType } from "@beatsync/shared";
import { sendToClient } from "@/utils/responses";

export const selectVisibleClients = <T extends { clientId: string }>({
  clients,
  viewer,
  hideParticipants,
}: {
  clients: T[];
  viewer: { clientId: string; isAdmin: boolean };
  hideParticipants: boolean;
}): T[] => {
  if (!hideParticipants || viewer.isAdmin) return clients;
  return clients.filter((client) => client.clientId === viewer.clientId);
};

export const createClientUpdate = (roomId: string, viewerClientId?: string): WSBroadcastType => {
  const room = globalManager.getRoom(roomId);
  const clients = room?.getClients() ?? [];
  const viewer = viewerClientId ? room?.getClient(viewerClientId) : undefined;
  const visibleClients: ClientDataType[] = viewer
    ? selectVisibleClients({ clients, viewer, hideParticipants: HIDE_PARTICIPANTS })
    : clients;

  return {
    type: "ROOM_EVENT",
    event: {
      type: "CLIENT_CHANGE",
      clients: visibleClients,
    },
  };
};

export const broadcastClientUpdates = (roomId: string): void => {
  const room = globalManager.getRoom(roomId);
  if (!room) return;

  for (const ws of room.getConnectedWebSockets()) {
    sendToClient({
      ws,
      message: createClientUpdate(roomId, ws.data.clientId),
    });
  }
};
