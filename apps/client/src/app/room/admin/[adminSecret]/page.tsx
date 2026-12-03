import { NewSyncer } from "@/components/NewSyncer";
import { DEMO_ROOM_ID, IS_SINGLE_ROOM_MODE } from "@/lib/demo";
import { redirect } from "next/navigation";

export default async function SingleRoomAdminPage({
  params,
}: {
  params: Promise<{ adminSecret: string }>;
}) {
  const { adminSecret } = await params;

  if (!IS_SINGLE_ROOM_MODE) {
    redirect(`/room/${DEMO_ROOM_ID}/admin/${encodeURIComponent(adminSecret)}`);
  }

  return <NewSyncer roomId={DEMO_ROOM_ID} adminSecret={adminSecret} />;
}
