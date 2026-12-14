import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `PIP:8yo,round face,head:body1:3.5;palette mustard/teal/cream;2D storybook,thick ink.
1 REF front/side/back/¾+6 expressions+mouths(A/E/O/M),plain bg;hero PIP_REF_v1.Anchors verbatim:'Pip,copper bob,teal bow LEFT,freckles,amber eyes,mustard coat,blue boots';never mirror-flip.
2 SHOT(3-5s,1 action)=[anchors]+[pose/expression/gaze]+[set/props]+[wide/med/close+move]+[light/style];NEG new face/hair/outfit,age/height change,extra fingers,text,watermark,morph.
3 LOCK seed fixed+logged;char-ref.85(LoRA/IP-Adapter,15-20 refs);same wardrobe/props/bg;start=prev last frame;match eyeline/direction;cut on action,dissolve=time-skip.
4 SOUND one clone(girl8,bright,pitch+2,speed.95);TTS first,≤12 words/line;lip-sync to vowels;ambience-28dB,music-18 duck-6,SFX on action.
5 QC face/hair/outfit/bow-side vs ref,regen worst shot only;deflicker,inpaint hands,upscale2x;1080p H.264 CRF18 AAC192k -14LUFS.
FIX drift→ref↑motion↓;swap→anchors/NEG;lips→shorten/resync;hands→crop/inpaint;flicker→CFG↓;muddy→music↓.`;

const count = [...entry].length;
if (count < 1 || count > 1000 || !entry.trim()) {
  throw new Error(`Invalid entry length: ${count} (must be 1..1000)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`\n[${count} characters]`);
