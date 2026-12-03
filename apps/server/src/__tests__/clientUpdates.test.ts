import { describe, expect, it } from "bun:test";
import { mockR2 } from "@/__tests__/mocks/r2";
import { selectVisibleClients } from "@/utils/clientUpdates";

mockR2();

const clients = [
  { clientId: "admin", username: "Host" },
  { clientId: "guest", username: "Listener" },
];

describe("selectVisibleClients", () => {
  it("only returns the viewer to non-admins when participants are hidden", () => {
    expect(
      selectVisibleClients({
        clients,
        viewer: { clientId: "guest", isAdmin: false },
        hideParticipants: true,
      })
    ).toEqual([clients[1]]);
  });

  it("keeps all participants visible to admins", () => {
    expect(
      selectVisibleClients({
        clients,
        viewer: { clientId: "admin", isAdmin: true },
        hideParticipants: true,
      })
    ).toEqual(clients);
  });
});
