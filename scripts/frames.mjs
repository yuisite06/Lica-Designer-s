import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import ffmpeg from "ffmpeg-static";

mkdirSync("public/frames", { recursive: true });

execFileSync(
  ffmpeg,
  ["-y", "-i", "rosa.mp4", "-c:v", "libwebp", "-quality", "92", "public/frames/frame_%03d.webp"],
  { stdio: "inherit" }
);