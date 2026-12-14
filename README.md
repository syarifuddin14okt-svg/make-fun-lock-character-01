[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) [![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/syarifuddin14okt-svg/make-fun-lock-character-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/syarifuddin14okt-svg/make-fun-lock-character-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

# Lock the Character, Lock the Look

> PIP:8yo,round face,freckles,amber eyes,copper bob,teal bow L,mustard raincoat,blue boots;mustard/teal/cream;head:body1:3.5;2D storybook,thick ink.
> 1 REF front/side/back/¾+6 expressions,plain bg;hero PIP_REF_v1.Anchors:'Pip,copper bob,teal bow,freckles,amber eyes,mustard coat,blue boots' always.
> 2 SHOT=[anchors]+[action/pose/expression]+[set]+[wide/med/close+move]+[light/time]+[style];NEG new face/hair/outfit,extra fingers,text,watermark,morph.
> 3 LOCK fixed seed;char-ref.85(LoRA/IP-Adapter if avail.,15-20 refs);same wardrobe/props/bg;start=prev last frame;match eyeline/direction;cut on action,dissolve=time-skip.
> 4 SOUND one clone(girl8,bright,pitch+2,speed.95);TTS first,≤12 words/line,.3s pause;lip-sync waveform/vowels;ambience-28dB,music-18 duck-6 under speech,SFX on action.
> 5 QC face/hair/outfit vs ref,no drift;deflicker,inpaint hands,upscale2x,24→48fps pans;1080p H.264 CRF18 AAC192k -14LUFS.
> FIX drift→ref↑motion↓;swap→anchors/NEG;lips→shorten/resync;flicker→CFG↓;muddy→music↓.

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
