import { NewSyncer } from "@/components/NewSyncer";
import { DEMO_ROOM_ID, IS_SINGLE_ROOM_MODE } from "@/lib/demo";
import { redirect } from "next/navigation";

export default function SingleRoomPage() {
  if (!IS_SINGLE_ROOM_MODE) {
    redirect("/");
  }

  return <NewSyncer roomId={DEMO_ROOM_ID} />;
}
