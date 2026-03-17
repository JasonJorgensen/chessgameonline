import { NextResponse } from "next/server";
import { getBaseUrl, isLocalhostUrl } from "@/lib/baseUrl";
import { createRoom, isRoomStoreError, type RoomSide } from "@/lib/gameRoomStore";

const buildPlayerUrl = (origin: string, roomId: string, side: RoomSide, token: string) =>
  `${origin}/?room=${roomId}&side=${side}&token=${token}`;

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      hostSide?: RoomSide;
    };
    const origin = getBaseUrl(request);
    const hostSide = body.hostSide === "black" ? "black" : "white";
    const createdRoom = await createRoom(hostSide);

    const inviteUrl = buildPlayerUrl(
      origin,
      createdRoom.room.roomId,
      createdRoom.inviteSide,
      createdRoom.inviteToken,
    );
    const shortInviteUrl = `${origin}/r/${createdRoom.shortCode}`;

    return NextResponse.json({
      room: createdRoom.room,
      playerUrl: buildPlayerUrl(
        origin,
        createdRoom.room.roomId,
        hostSide,
        createdRoom.playerToken,
      ),
      inviteUrl,
      shortInviteUrl,
      roomUrl: `${origin}/?room=${createdRoom.room.roomId}`,
      isLocalhost: isLocalhostUrl(shortInviteUrl),
    });
  } catch (error) {
    if (isRoomStoreError(error)) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }

    return NextResponse.json({ error: "Unable to create a game room right now." }, { status: 500 });
  }
}
