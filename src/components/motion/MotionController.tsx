
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("motion");
      root.classList.add("motion-ready");
      return;
    }

    root.classList.add("motion");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    const observeElements = () => {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        observer.observe(element);
      });
    };

    observeElements();
    root.classList.add("motion-ready");

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
