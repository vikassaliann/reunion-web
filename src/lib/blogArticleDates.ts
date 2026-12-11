import type { BlogPost } from "@/data/blogs";

const MONTH_TO_NUM: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/** ISO date from `date` display string (e.g. "October 2025") or explicit publishedAt. */
export function blogDatePublishedIso(post: BlogPost): string {
  if (post.publishedAt) return post.publishedAt;
  const m = post.date?.trim().match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (m) {
    const mm = MONTH_TO_NUM[m[1].toLowerCase()];
    if (mm) return `${m[2]}-${mm}-01`;
  }
  return "2025-10-01";
}

export function blogDateModifiedIso(post: BlogPost): string {
  return post.updatedAt ?? blogDatePublishedIso(post);
}