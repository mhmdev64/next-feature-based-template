import { toast } from "sonner";

export const copyClipboard = async (text: string): Promise<boolean> => {
  if (!text) return false;

  try {
    await navigator.clipboard.writeText(text);
    toast.success("Copied successfully.");
    return true;
  } catch {
    toast.error("Copy error");
    return false;
  }
};
