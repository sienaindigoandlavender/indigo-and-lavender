import fs from "fs";
import path from "path";
import type { Story } from "./journal";

/* The Higgsfield render when it has landed (public/journal/<slug>.jpg), otherwise our own photo. */
export function storyImage(s: Story): string {
  const own = `/journal/${s.slug}.jpg`;
  return fs.existsSync(path.join(process.cwd(), "public", own)) ? own : s.fallback;
}
export const isPackshot = (src: string) => src.startsWith("/shop/");
