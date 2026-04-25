import { useRowData } from "../context";
import { GripVerticalIcon } from "lucide-react";

export function RowDragHandler() {
  const { dragHandlerProps } = useRowData();

  return (
    <button
      className="text-fg-muted hover:text-fg-muted flex cursor-grab flex-col items-center justify-center transition-colors select-none"
      {...dragHandlerProps.attributes}
      {...dragHandlerProps.listeners}
    >
      <GripVerticalIcon className="size-5 stroke-[1.5px]" />
    </button>
  );
}
