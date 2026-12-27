import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { getSeo, renderSeoTags } from "@/lib/seo";

// Keeps the document head in step with the current page after in-app navigation.
// The first page already has its tags, written into the HTML at build time.
const Seo = () => {
  const [location] = useLocation();
  const previousLocation = useRef<string | null>(null);
  const isHistoryNavigation = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isHistoryNavigation.current = true;
      setTimeout(() => {
        isHistoryNavigation.current = false;
      }, 100);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const seo = getSeo(location);
    document.title = seo.title;
    document.head.querySelectorAll("[data-seo]").forEach((element) => element.remove());
    document.head.insertAdjacentHTML("beforeend", renderSeoTags(seo));

    // Start new pages at the top, but let Back and Forward restore their position
    const isNewPage = previousLocation.current !== null && previousLocation.current !== location;
    if (isNewPage && !isHistoryNavigation.current) {
      window.scrollTo(0, 0);
    }
    previousLocation.current = location;
  }, [location]);

  return null;
};

export default Seo;
