// Normalizes each recorded scene clip, concatenates them, burns in
// captions timed to each clip's actual recorded duration, and re-encodes
// to libx264 (Playwright's own recording is hardcoded VP8 @ 1Mbps, which
// looks soft on text-heavy UI). Requires ffmpeg + ffprobe on PATH.
//
// Usage: node scripts/demo-video/build.mjs

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAW_DIR = path.join(__dirname, "output", "raw");
const NORM_DIR = path.join(__dirname, "output", "normalized");
const FINAL_PATH = path.join(__dirname, "output", "abler-ai-hub-demo.mp4");
const SRT_PATH = path.join(__dirname, "output", "captions.srt");

// Scene order + the caption burned in during that scene, per the 7-scene
// storyboard from the research report.
const SCENES = [
  { file: "scene1_home.webm", caption: "One place to learn, build, and use AI at Abler Nordic" },
  { file: "scene2_academy.webm", caption: "Short, visual lessons -- not 1,000-word articles" },
  { file: "scene3_prompts.webm", caption: "A searchable library of ready-to-use prompts" },
  { file: "scene4_workflow.webm", caption: "Workflows built for real investment tasks -- with confidentiality built in" },
  { file: "scene5_calculator.webm", caption: "Interactive tools you can trust -- deterministic, auditable math" },
  { file: "scene6_search.webm", caption: "Find anything in seconds" },
  { file: "scene7_responsible.webm", caption: "Built responsibly. Built for everyone. Explore Abler AI Hub." },
];

function sh(cmd, args) {
  return execFileSync(cmd, args, { stdio: ["ignore", "pipe", "inherit"] }).toString();
}

function ffprobeDuration(file) {
  const out = sh("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1",
    file,
  ]);
  return parseFloat(out.trim());
}

function srtTimestamp(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.round((seconds - Math.floor(seconds)) * 1000);
  const pad = (n, len = 2) => String(n).padStart(len, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function main() {
  fs.mkdirSync(NORM_DIR, { recursive: true });

  const durations = [];
  console.log("Normalizing clips to 1280x720 @ 30fps libx264...");
  for (const scene of SCENES) {
    const src = path.join(RAW_DIR, scene.file);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing recorded clip: ${src}. Run record.mjs first.`);
    }
    const dest = path.join(NORM_DIR, scene.file.replace(".webm", ".mp4"));
    sh("ffmpeg", [
      "-y", "-i", src,
      "-vf", "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=30",
      "-c:v", "libx264", "-preset", "medium", "-crf", "20",
      "-an",
      dest,
    ]);
    const dur = ffprobeDuration(dest);
    durations.push(dur);
    console.log(`  ${scene.file} -> ${dur.toFixed(2)}s`);
  }

  // Build SRT with one caption per scene, timed to actual clip durations.
  let cursor = 0;
  let srt = "";
  SCENES.forEach((scene, i) => {
    const start = cursor;
    const end = cursor + durations[i];
    srt += `${i + 1}\n${srtTimestamp(start)} --> ${srtTimestamp(end)}\n${scene.caption}\n\n`;
    cursor = end;
  });
  fs.writeFileSync(SRT_PATH, srt, "utf-8");
  console.log(`Captions written -> ${SRT_PATH} (total ${cursor.toFixed(1)}s)`);

  // Concat via the concat demuxer (same codec/res/fps for all clips, so no
  // re-encode needed here).
  const concatListPath = path.join(NORM_DIR, "concat.txt");
  const concatList = SCENES.map((s) => `file '${path.join(NORM_DIR, s.file.replace(".webm", ".mp4"))}'`).join("\n");
  fs.writeFileSync(concatListPath, concatList, "utf-8");

  const concatenatedPath = path.join(NORM_DIR, "concatenated.mp4");
  sh("ffmpeg", ["-y", "-f", "concat", "-safe", "0", "-i", concatListPath, "-c", "copy", concatenatedPath]);
  console.log("Concatenated clips.");

  // Burn in captions and do the final encode.
  const escapedSrt = SRT_PATH.replace(/:/g, "\\:");
  sh("ffmpeg", [
    "-y", "-i", concatenatedPath,
    "-vf", `subtitles=${escapedSrt}:force_style='FontName=Arial,FontSize=20,PrimaryColour=&HFFFFFF&,OutlineColour=&H000000&,BorderStyle=3,Outline=1,Shadow=0,MarginV=40'`,
    "-c:v", "libx264", "-preset", "medium", "-crf", "19",
    "-pix_fmt", "yuv420p",
    FINAL_PATH,
  ]);

  console.log(`\nDone -> ${FINAL_PATH}`);
}

main();
