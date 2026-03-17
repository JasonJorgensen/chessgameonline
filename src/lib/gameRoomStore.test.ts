import { beforeEach, describe, expect, it } from "vitest";
import {
  createRoom,
  getInviteByShortCode,
  getRoomSnapshot,
  makeRoomMove,
  offerDraw,
  resetRoom,
  respondToDraw,
  resignRoom,
} from "./gameRoomStore";

const clearRoomStore = () => {
  const g = globalThis as typeof globalThis & {
    __chessRooms?: Map<string, unknown>;
    __chessShort?: Map<string, unknown>;
  };
  g.__chessRooms?.clear();
  g.__chessShort?.clear();
};

describe("gameRoomStore", () => {
  beforeEach(() => {
    delete process.env.VERCEL;
    delete process.env.KV_REST_API_URL;
    delete process.env.KV_REST_API_TOKEN;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    clearRoomStore();
  });

  it("creates a room and gives the invitee the opposite color", async () => {
    const createdRoom = await createRoom("white");
    const invitedRoom = await getRoomSnapshot(createdRoom.room.roomId, createdRoom.inviteToken);

    expect(createdRoom.room.playerColor).toBe("w");
    expect(invitedRoom.playerColor).toBe("b");
    expect(invitedRoom.roomId).toBe(createdRoom.room.roomId);
  });

  it("stores moves and lets either player reset the room", async () => {
    const createdRoom = await createRoom("white");
    const movedRoom = await makeRoomMove({
      roomId: createdRoom.room.roomId,
      token: createdRoom.playerToken,
      from: "e2",
      to: "e4",
    });
    const blackView = await getRoomSnapshot(createdRoom.room.roomId, createdRoom.inviteToken);
    const resetView = await resetRoom(createdRoom.room.roomId, createdRoom.inviteToken);

    expect(movedRoom.status.turn).toBe("b");
    expect(blackView.lastMove).toEqual({ from: "e2", to: "e4" });
    expect(resetView.lastMove).toBeNull();
    expect(resetView.status.turn).toBe("w");
  });

  it("rejects moves from the wrong side", async () => {
    const createdRoom = await createRoom("white");

    await expect(
      makeRoomMove({
        roomId: createdRoom.room.roomId,
        token: createdRoom.inviteToken,
        from: "e7",
        to: "e5",
      }),
    ).rejects.toThrow("It is not your turn yet.");
  });

  it("handles resignation and draw offer", async () => {
    const createdRoom = await createRoom("white");

    const afterResign = await resignRoom(createdRoom.room.roomId, createdRoom.playerToken);
    expect(afterResign.gameOverReason).toBe("resignation");
    expect(afterResign.resignedBy).toBe("white");
    expect(afterResign.status.isGameOver).toBe(true);
  });

  it("returns short invite mapping for join link", async () => {
    const createdRoom = await createRoom("white");
    expect(createdRoom.shortCode).toBeDefined();
    expect(createdRoom.shortCode.length).toBe(6);

    const invite = await getInviteByShortCode(createdRoom.shortCode);
    expect(invite).not.toBeNull();
    expect(invite!.roomId).toBe(createdRoom.room.roomId);
    expect(invite!.token).toBe(createdRoom.inviteToken);
    expect(invite!.side).toBe("black");
  });

  it("handles draw offer and accept", async () => {
    const createdRoom = await createRoom("white");

    const afterOffer = await offerDraw(createdRoom.room.roomId, createdRoom.inviteToken);
    expect(afterOffer.drawOfferBy).toBe("black");

    const afterAccept = await respondToDraw(createdRoom.room.roomId, createdRoom.playerToken, true);
    expect(afterAccept.gameOverReason).toBe("draw_agreed");
    expect(afterAccept.status.isGameOver).toBe(true);
  });
});
