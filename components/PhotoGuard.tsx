"use client";
import { useEffect } from "react";

// House rule for every site: photos can't be saved (no right-click, drag or long-press save). The photographs belong to
// Indigo & Lavender (Jacqueline, 10 Dec 2026: "photos belong to indigo&lavender and cannot be reproduced without our permission").
const MEDIA = "img, picture, video, [data-photo]";

export default function PhotoGuard() {
  useEffect(() => {
    const stop = (e: Event) => {
      if ((e.target as Element | null)?.closest?.(MEDIA)) e.preventDefault();
    };
    document.addEventListener("contextmenu", stop);
    document.addEventListener("dragstart", stop);
    return () => {
      document.removeEventListener("contextmenu", stop);
      document.removeEventListener("dragstart", stop);
    };
  }, []);
  return null;
}
