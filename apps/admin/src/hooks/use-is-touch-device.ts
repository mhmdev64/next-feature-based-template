import { useState } from "react";
import useIsomorphicEffect from "@/hooks/use-isomorphic-effect";

export function useIsTouchDevice() {
  const [mq] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(pointer: coarse)")
      : null,
  );
  const [isTouchDevice, setIsTouchDevice] = useState(mq?.matches ?? false);

  useIsomorphicEffect(() => {
    if (!mq) return;

    function handle(event: MediaQueryListEvent) {
      setIsTouchDevice(event.matches);
    }

    mq.addEventListener("change", handle);
    return () => mq!.removeEventListener("change", handle);
  }, [mq]);

  return isTouchDevice;
}
