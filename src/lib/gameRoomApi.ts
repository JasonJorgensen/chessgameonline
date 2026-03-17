import type { PieceSymbol, Square } from "chess.js";
import type { LastMove, PlayerColor, GameStatus } from "./chessEngine";
import type { GameOverReason, RoomSide, RoomStorageMode } from "./gameRoomStore";

export type OnlineRoomSnapshot = {
  roomId: string;
  fen: string;
  status: GameStatus;
  lastMove: LastMove | null;
  playerColor: PlayerColor;
  playerSide: RoomSide;
  storageMode: RoomStorageMode;
  updatedAt: string;
  gameOverReason: GameOverReason;
  resignedBy?: RoomSide | null;
  drawOfferBy?: RoomSide | null;
};

export type CreateRoomResponse = {
  room: OnlineRoomSnapshot;
  playerUrl: string;
  inviteUrl: string;
  shortInviteUrl: string;
  roomUrl: string;
  /** True when invite links use localhost; only same-PC can connect. */
  isLocalhost?: boolean;
};

type ApiErrorResponse = {
  error?: string;
};

export class RoomApiError extends Error {
  readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "RoomApiError";
    this.statusCode = statusCode;
  }
}

const readJson = async <T>(response: Response): Promise<T> => {
  const payload = (await response.json().catch(() => ({}))) as T & ApiErrorResponse;

  if (!response.ok) {
    throw new RoomApiError(payload.error ?? "Request failed.", response.status);
  }

  return payload;
};

export const createOnlineRoom = async (hostSide: RoomSide = "white") => {
  const response = await fetch("/api/game-rooms", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ hostSide }),
  });

  return readJson<CreateRoomResponse>(response);
};

export const fetchOnlineRoom = async (roomId: string, token: string) => {
  const response = await fetch(`/api/game-rooms/${roomId}?token=${encodeURIComponent(token)}`, {
    cache: "no-store",
  });
  const payload = await readJson<{ room: OnlineRoomSnapshot }>(response);
  return payload.room;
};

export const sendOnlineMove = async (input: {
  roomId: string;
  token: string;
  from: Square;
  to: Square;
  promotion?: PieceSymbol;
}) => {
  const response = await fetch(`/api/game-rooms/${input.roomId}/move`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      token: input.token,
      from: input.from,
      to: input.to,
      promotion: input.promotion,
    }),
  });

  const payload = await readJson<{ room: OnlineRoomSnapshot }>(response);
  return payload.room;
};

export const resetOnlineRoom = async (roomId: string, token: string) => {
  const response = await fetch(`/api/game-rooms/${roomId}/reset`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token }),
  });

  const payload = await readJson<{ room: OnlineRoomSnapshot }>(response);
  return payload.room;
};

export const resignOnlineRoom = async (roomId: string, token: string) => {
  const response = await fetch(`/api/game-rooms/${roomId}/resign`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token }),
  });

  const payload = await readJson<{ room: OnlineRoomSnapshot }>(response);
  return payload.room;
};

export const offerDrawOnline = async (roomId: string, token: string) => {
  const response = await fetch(`/api/game-rooms/${roomId}/draw-offer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token }),
  });

  const payload = await readJson<{ room: OnlineRoomSnapshot }>(response);
  return payload.room;
};

export const respondToDrawOnline = async (roomId: string, token: string, accept: boolean) => {
  const response = await fetch(`/api/game-rooms/${roomId}/draw-response`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token, accept }),
  });

  const payload = await readJson<{ room: OnlineRoomSnapshot }>(response);
  return payload.room;
};
