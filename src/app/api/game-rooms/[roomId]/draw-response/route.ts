import { NextResponse } from "next/server";
import { isRoomStoreError, respondToDraw } from "@/lib/gameRoomStore";

type RouteContext = {
  params: Promise<{
    roomId: string;
  }>;
};

export async function POST(request: Request, context: RouteContext) {
  try {
    const { roomId } = await context.params;
    const body = (await request.json()) as {
      token?: string;
      accept?: boolean;
    };

    if (!body.token || typeof body.accept !== "boolean") {
      return NextResponse.json({ error: "Missing token or accept flag." }, { status: 400 });
    }

    const room = await respondToDraw(roomId, body.token, body.accept);
    return NextResponse.json({ room });
  } catch (error) {
    if (isRoomStoreError(error)) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }

    return NextResponse.json({ error: "Unable to respond to draw offer." }, { status: 500 });
  }
}
