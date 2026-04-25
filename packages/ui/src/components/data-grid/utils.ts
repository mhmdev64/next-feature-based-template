import { Column } from "@tanstack/react-table";
import { CSSProperties } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { defaultDropAnimationSideEffects, DropAnimation } from "@dnd-kit/core";

export function getRootColumn(
  column: Column<any, any>,
): Column<any, any> | undefined {
  let currentColumn = column?.parent;
  while (currentColumn?.parent) {
    currentColumn = currentColumn.parent;
  }
  return currentColumn;
}

export function getColumnPinningStyles(
  column: Column<any>,
): [CSSProperties, string] {
  const isPinned = column.getIsPinned();
  const isLastLeftPinnedColumn =
    isPinned === "left" && column.getIsLastColumn("left");
  const isFirstRightPinnedColumn =
    isPinned === "right" && column.getIsFirstColumn("right");

  return [
    {
      left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
      right: isPinned === "right" ? `${column.getAfter("right")}px` : undefined,
      width: column.getSize(),
    },
    cn({
      "sticky z-40 bg-bg dark:bg-bg-100": isPinned,
      "border-e": isLastLeftPinnedColumn,
      "border-s": isFirstRightPinnedColumn,
    }),
  ];
}

export const dropAnimationConfig: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: "0.5",
      },
      dragOverlay: {},
    },
  }),
};
