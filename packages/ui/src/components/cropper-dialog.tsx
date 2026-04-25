"use client";

import { useMemo, useRef } from "react";
import { Button } from "./button";
import { CircleStencil, Cropper, CropperRef } from "react-mobile-cropper";
import "react-mobile-cropper/dist/style.css";
import { CropIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./dialog";
import { cn } from "@workspace/ui/lib/utils";

export type CropperDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  imageFile: File;
  onCrop?: (imageFile: File) => void;
};

export function CropperDialog(props: CropperDialogProps) {
  const { open, onOpenChange, imageFile, onCrop } = props;

  const imageSrc = useMemo(
    () => (open ? URL.createObjectURL(imageFile) : ""),
    [imageFile],
  );

  const cropperRef = useRef<CropperRef>(null);

  const handleCrop = () => {
    if (!cropperRef.current) return;
    cropperRef.current
      .getCanvas({
        maxWidth: 1024,
        maxHeight: 1024,
      })
      ?.toBlob(
        (blob) => {
          if (!blob) return;
          const file = new File([blob], imageFile.name);
          if (onCrop) onCrop(file);
          onOpenChange(false);
        },
        "image/jpeg",
        75,
      );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "w-full max-lg:h-dvh lg:min-h-[min(36rem,100dvh)] max-h-[calc(100vh-2rem)] sm:max-w-lg",
          "flex flex-col",
        )}
        showCloseButton
      >
        <DialogHeader>
          <div className="flex shrink-0 items-center gap-4">
            <CropIcon className="ms-2" />
            <DialogTitle className="grow">Crop</DialogTitle>
          </div>
        </DialogHeader>
        <div
          className={cn(
            "grid grow grid-cols-1 items-center justify-center overflow-hidden",
          )}
        >
          <Cropper
            ref={cropperRef}
            src={imageSrc}
            className="size-full rounded-lg"
            stencilComponent={CircleStencil}
            stencilProps={{
              aspectRatio: 1,
              grid: true,
            }}
            defaultSize={{
              width: Infinity,
              height: Infinity,
            }}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button
            variant="default"
            className="sm:min-w-24"
            onClick={() => handleCrop()}
          >
            Crop
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
