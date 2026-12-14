[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) [![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/syarifuddin14okt-svg/make-fun-lock-character-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/syarifuddin14okt-svg/make-fun-lock-character-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

# Lock the Character, Lock the Look

> PIP:8yo,round face,head:body1:3.5;palette mustard/teal/cream;2D storybook,thick ink.
> 1 REF front/side/back/¾+6 expressions+mouths(A/E/O/M),plain bg;hero PIP_REF_v1.Anchors verbatim:'Pip,copper bob,teal bow LEFT,freckles,amber eyes,mustard coat,blue boots';never mirror-flip.
> 2 SHOT(3-5s,1 action)=[anchors]+[pose/expression/gaze]+[set/props]+[wide/med/close+move]+[light/style];NEG new face/hair/outfit,age/height change,extra fingers,text,watermark,morph.
> 3 LOCK seed fixed+logged;char-ref.85(LoRA/IP-Adapter,15-20 refs);same wardrobe/props/bg;start=prev last frame;match eyeline/direction;cut on action,dissolve=time-skip.
> 4 SOUND one clone(girl8,bright,pitch+2,speed.95);TTS first,≤12 words/line;lip-sync to vowels;ambience-28dB,music-18 duck-6,SFX on action.
> 5 QC face/hair/outfit/bow-side vs ref,regen worst shot only;deflicker,inpaint hands,upscale2x;1080p H.264 CRF18 AAC192k -14LUFS.
> FIX drift→ref↑motion↓;swap→anchors/NEG;lips→shorten/resync;hands→crop/inpaint;flicker→CFG↓;muddy→music↓.

## Why

One dense, reusable formula: an original character (Pip) with fixed identity anchors and a reference sheet, a slot-based shot prompt template, continuity locks (seed, character reference / LoRA, wardrobe, last-frame chaining, transitions), a single voice profile with lip-sync and mix defaults, QC/export settings, and a troubleshooting checklist — all inside the 1,000-character limit.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-lock node main.ts
cat /tmp/out-lock/entry.txt
```

Requires Node 22+. Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and logs the entry with its character count.

## License

MIT — see [LICENSE](LICENSE).
