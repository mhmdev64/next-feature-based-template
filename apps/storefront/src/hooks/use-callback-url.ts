import { useSearchParams } from "next/navigation";
import { getCallbackUrl } from "@/lib/utils/callback-url";

export function useCallbackUrl() {
  const searchParams = useSearchParams();
  return getCallbackUrl(searchParams);
}
