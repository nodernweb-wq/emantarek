import { DEFAULTS } from "@/data/site";

// All pages/components read content from here. Today it returns the defaults of data/site.js.
// To add a dashboard later, only this function changes (read from Firebase/DB and fall back to DEFAULTS).
export async function getContent() {
  return DEFAULTS;
}
