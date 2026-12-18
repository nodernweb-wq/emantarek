// "3:4" / "1080x1350" -> CSS aspect-ratio; invalid/empty -> fallback
export const ratioOf = (v, fallback = "9 / 16") => { const m = /^\s*(\d+(?:\.\d+)?)\s*[:x×/]\s*(\d+(?:\.\d+)?)\s*$/.exec(v || ""); if (!m) return fallback; const r = m[1] / m[2]; return r > 0.3 && r < 3.5 ? `${m[1]} / ${m[2]}` : fallback; };
