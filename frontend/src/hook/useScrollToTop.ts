import { useLayoutEffect } from "react";

export const useScrollToTop = (): void => {
  useLayoutEffect(() => {
    if (typeof window === undefined) {
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
};
