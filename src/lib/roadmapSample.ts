import { readFileSync } from "node:fs";
import { join } from "node:path";
import { roadmapSample } from "@/content/site";

export function hasRoadmapSample() {
  try {
    const pdf = readFileSync(join(process.cwd(), "public", roadmapSample.pdf));
    const cover = readFileSync(join(process.cwd(), "public", roadmapSample.cover));
    return pdf.subarray(0, 5).toString() === "%PDF-"
      && pdf.includes("%%EOF")
      && cover.length > 12
      && cover.subarray(0, 4).toString() === "RIFF"
      && cover.subarray(8, 12).toString() === "WEBP";
  } catch {
    return false;
  }
}
