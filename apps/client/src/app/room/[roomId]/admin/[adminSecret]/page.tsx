import { NewSyncer } from "@/components/NewSyncer";
import { DEMO_ROOM_ID, IS_SINGLE_ROOM_MODE } from "@/lib/demo";
import { validateFullRoomId } from "@/lib/room";
import { redirect } from "next/navigation";

export default async function RoomAdminPage({
  params,
}: {
  params: Promise<{ roomId: string; adminSecret: string }>;
}) {
  const { roomId, adminSecret } = await params;

  if (IS_SINGLE_ROOM_MODE) {
    redirect(`/room/admin/${encodeURIComponent(adminSecret)}`);
  }

  if (!validateFullRoomId(roomId)) {
    redirect("/");
  }

  return <NewSyncer roomId={roomId} adminSecret={adminSecret} />;
}
