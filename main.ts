import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `PIP:8yo,round face,freckles,amber eyes,copper bob,teal bow L,mustard raincoat,blue boots;mustard/teal/cream;head:body1:3.5;2D storybook,thick ink.
1 REF front/side/back/¾+6 expressions,plain bg;hero PIP_REF_v1.Anchors:'Pip,copper bob,teal bow,freckles,amber eyes,mustard coat,blue boots' always.
2 SHOT=[anchors]+[action/pose/expression]+[set]+[wide/med/close+move]+[light/time]+[style];NEG new face/hair/outfit,extra fingers,text,watermark,morph.
3 LOCK fixed seed;char-ref.85(LoRA/IP-Adapter if avail.,15-20 refs);same wardrobe/props/bg;start=prev last frame;match eyeline/direction;cut on action,dissolve=time-skip.
4 SOUND one clone(girl8,bright,pitch+2,speed.95);TTS first,≤12 words/line,.3s pause;lip-sync waveform/vowels;ambience-28dB,music-18 duck-6 under speech,SFX on action.
5 QC face/hair/outfit vs ref,no drift;deflicker,inpaint hands,upscale2x,24→48fps pans;1080p H.264 CRF18 AAC192k -14LUFS.
FIX drift→ref↑motion↓;swap→anchors/NEG;lips→shorten/resync;flicker→CFG↓;muddy→music↓.`;

const count = [...entry].length;
if (count < 1 || count > 1000 || !entry.trim()) {
  throw new Error(`Invalid entry length: ${count} (must be 1..1000)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`\n[${count} characters]`);
