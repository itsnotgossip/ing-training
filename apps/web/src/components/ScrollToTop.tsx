"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Every new page starts at the very top, above the helpline bar, as on a
// normal website. Next.js would otherwise scroll only as far as the page
// content, leaving the helpline bar above the fold. Back and forward keep
// the browser's own scroll position.
export function ScrollToTop() {
  const pathname = usePathname();
  const historyNav = useRef(false);

  useEffect(() => {
    const onPop = () => { historyNav.current = true; };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (historyNav.current) {
      historyNav.current = false;
      return;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
