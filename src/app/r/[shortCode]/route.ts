import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/baseUrl";
import { getInviteByShortCode, isRoomStoreError } from "@/lib/gameRoomStore";

type RouteContext = {
  params: Promise<{ shortCode: string }>;
};

export async function GET(request: Request, context: RouteContext) {
  try {
    const { shortCode } = await context.params;
    const origin = getBaseUrl(request);

    const invite = await getInviteByShortCode(shortCode);
    if (!invite) {
      return NextResponse.redirect(
        `${origin}/?error=invite_expired`,
        302,
      );
    }

    const fullUrl = `${origin}/?room=${invite.roomId}&side=${invite.side}&token=${invite.token}`;
    return NextResponse.redirect(fullUrl, 302);
  } catch (error) {
    if (isRoomStoreError(error)) {
      const origin = getBaseUrl(request);
      return NextResponse.redirect(
        `${origin}/?error=${encodeURIComponent(error.message)}`,
        302,
      );
    }
    throw error;
  }
}
