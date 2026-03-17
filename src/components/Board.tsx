"use client";

import type { Square } from "chess.js";
import dynamic from "next/dynamic";
import type { CSSProperties } from "react";
import type { LastMove } from "../lib/chessEngine";
import { getPieceRenderers } from "../lib/pieceThemes";
import type { StylePreset } from "../lib/stylePresets";

const Chessboard = dynamic(() => import("react-chessboard").then((module) => module.Chessboard), {
  ssr: false,
});

export type AnalysisArrow = {
  startSquare: string;
  endSquare: string;
  color: string;
};

type BoardProps = {
  fen: string;
  boardWidth: number;
  stylePreset: StylePreset;
  orientation: "white" | "black";
  selectedSquare: Square | null;
  legalTargets: Square[];
  lastMove: LastMove | null;
  analysisArrow: AnalysisArrow[];
  disabled?: boolean;
  onSquareClick: (square: Square) => void;
  onPieceDrop: (sourceSquare: Square, targetSquare: Square | null) => boolean;
};

/** Chess convention: a1 is dark. isDark = (file + rank) % 2 === 1. A7, C7, E7, G7 = dark (lavender). */
const isDarkSquare = (square: string): boolean => {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]);
  return (file + rank) % 2 === 1;
};

const createSquareStyles = ({
  legalTargets,
  selectedSquare,
  lastMove,
  stylePreset,
}: Pick<BoardProps, "legalTargets" | "selectedSquare" | "lastMove" | "stylePreset">): Record<
  string,
  CSSProperties
> => {
  const squareStyles: Record<string, CSSProperties> = {};

  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  for (const file of files) {
    for (let rank = 1; rank <= 8; rank++) {
      const square = `${file}${rank}`;
      squareStyles[square] = {
        backgroundColor: isDarkSquare(square) ? stylePreset.darkSquare : stylePreset.lightSquare,
      };
    }
  }

  for (const target of legalTargets) {
    squareStyles[target] = {
      ...squareStyles[target],
      boxShadow: `inset 0 0 0 999px ${stylePreset.moveHint}`,
      borderRadius: "0",
    };
  }

  if (selectedSquare) {
    squareStyles[selectedSquare] = {
      ...squareStyles[selectedSquare],
      boxShadow: `inset 0 0 0 4px ${stylePreset.selectedRing}`,
    };
  }

  if (lastMove) {
    for (const square of [lastMove.from, lastMove.to]) {
      squareStyles[square] = {
        ...squareStyles[square],
        outline: "3px solid rgba(255, 255, 255, 0.4)",
        outlineOffset: "-3px",
      };
    }
  }

  return squareStyles;
};

const createSquareRenderer = (squareStyles: Record<string, CSSProperties>) => {
  return ({
    square,
    children,
  }: {
    piece: { pieceType: string } | null;
    square: string;
    children?: React.ReactNode;
  }) => {
    const baseStyle = squareStyles[square];
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...baseStyle,
        }}
      >
        {children}
      </div>
    );
  };
};

export function Board({
  fen,
  boardWidth,
  stylePreset,
  orientation,
  selectedSquare,
  legalTargets,
  lastMove,
  analysisArrow,
  disabled = false,
  onSquareClick,
  onPieceDrop,
}: BoardProps) {
  const squareOverrideCss = (() => {
    const dark: string[] = [];
    const light: string[] = [];
    for (const f of ["a", "b", "c", "d", "e", "f", "g", "h"]) {
      for (let r = 1; r <= 8; r++) {
        const sq = `${f}${r}`;
        if (isDarkSquare(sq)) dark.push(sq);
        else light.push(sq);
      }
    }
    const darkSel = dark.map((s) => `[data-square="${s}"]`).join(",");
    const lightSel = light.map((s) => `[data-square="${s}"]`).join(",");
    return `.chess-board-override ${darkSel}{background-color:${stylePreset.darkSquare}!important}.chess-board-override ${lightSel}{background-color:${stylePreset.lightSquare}!important}`;
  })();

  return (
    <div className="board-shell chess-board-override" style={{ width: `${boardWidth}px` }}>
      <style dangerouslySetInnerHTML={{ __html: squareOverrideCss }} />
      <Chessboard
        options={{
          position: fen,
          boardOrientation: orientation,
          allowDragging: !disabled,
          allowDragOffBoard: true,
          showNotation: true,
          pieces: getPieceRenderers(stylePreset.pieceTheme),
          arrows: analysisArrow,
          animationDurationInMs: 160,
          boardStyle: {
            width: "100%",
            borderRadius: "26px",
            overflow: "hidden",
            boxShadow: "0 24px 65px rgba(15, 23, 42, 0.35)",
          },
          lightSquareStyle: {
            backgroundColor: stylePreset.lightSquare,
          },
          darkSquareStyle: {
            backgroundColor: stylePreset.darkSquare,
          },
          squareStyles: {},
          squareRenderer: createSquareRenderer(
            createSquareStyles({
              legalTargets,
              selectedSquare,
              lastMove,
              stylePreset,
            }),
          ),
          canDragPiece: ({ piece }) => !disabled && piece?.pieceType?.startsWith(orientation[0]),
          onSquareClick: ({ square }) => onSquareClick(square as Square),
          onPieceDrop: ({ sourceSquare, targetSquare }) =>
            onPieceDrop(sourceSquare as Square, targetSquare as Square | null),
        }}
      />
    </div>
  );
}
