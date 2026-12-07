# Video prompts — Magh Mela promo film (Google Flow / Veo)

A **40-second** film (5 shots × 8 s) made from the images already generated with
[image-prompts.md](image-prompts.md). An optional 6th shot makes it 48 s.

Updated 2026-12-07.

> **Before you use it** (DESIGN.md §3.6, gap **G-01**):
> - This is AI footage of a real event. If it is published (site, YouTube, Instagram), label it
>   "AI-generated / illustrative" and tick the platform's AI / altered-content disclosure.
> - Never present it as real footage of a real person or a real year's Mela.

## 1. Why five prompts and not one

Google Flow (Veo 3.x) makes **one clip of about 8 seconds per prompt**. A 30+ second film is
several clips joined together. So each shot below has its own prompt, and each one starts from
one of your images (**Frames to Video**: the image is the first frame and Veo animates it).

The shots follow one day at the Mela, **dawn → morning → afternoon → sunset → evening aarti**,
so the light changes naturally from cut to cut.

| # | Time | Start image (ID in image-prompts.md) | What moves |
|---|---|---|---|
| 1 | 0–8 s | **L01** Hero slide 1, sunrise at the Sangam (16:9) | slow push-in, gulls, boats, mist |
| 2 | 8–16 s | **R06** Morning dip | water poured from the lota to the sun |
| 3 | 16–24 s | **H04** Akhara camp entrance | sadhus walk away, flags ripple, smoke |
| 4 | 24–32 s | **C02** Sunset on the pontoon bridge | silhouettes walk across, sun shimmers |
| 5 | 32–40 s | **R01** Evening aarti | brass lamps swing in circles, sparks |
| 6 (optional) | 40–48 s | **H02** Night aerial of the tent city (or **L14** tents at dusk) | slow pull-back, lights flicker, room for a title |

All six images are 16:9, so Flow does not crop them. A 4:3 or 4:5 image (L02–L11, E01–E06)
works too, but Flow crops it to 16:9; check the crop before generating.

## 2. How to make it in Google Flow

1. Open Flow → **New project**. Settings: model **Veo 3.1** (use *Fast* to test, *Quality* for the
   final), aspect ratio **16:9**, 2–4 outputs per prompt.
2. Choose **Frames to Video**, upload the shot's image as the **first frame**, leave the last frame empty.
3. Paste the shot's prompt from §3 exactly as it is and generate.
4. Pick the best result → **Add to scene**. Repeat for shots 2–5 (or 6), each added after the
   previous one in **Scenebuilder**.
5. Export the scene. Or download the clips and join them in any editor (CapCut, Premiere,
   DaVinci) with a **0.5 s cross-dissolve** between shots; this hides small jumps in light and sound.
6. Add text (title, website name, dates) **in the editor, not in the prompt**. Veo misspells text.
   Put Mela dates only from `lib/content/edition.ts` (official source), never typed by hand.
7. Sound: each clip has its own ambient sound. For a smooth film, lower the clip sound and lay one
   licensed instrumental track (flute / santoor / soft tanpura) over the whole 40 s.

Flow's button names change from time to time; if one is missing, look for the same step under a
slightly different name. Expect to regenerate a shot 2–3 times; the first result is not the verdict.

## 3. Prompts (paste one block per shot)

#### Shot 1 · Dawn at the Sangam — start frame: L01

```text
Animate this photograph as one slow, calm cinematic shot. Camera: very slow, steady push-in toward the confluence, no shake, no cuts. Motion: the elderly sadhu in the saffron shawl stands still, only the edge of his shawl stirs in the breeze; the wooden boats bob gently and drift slightly to the right; the flock of white gulls glides across the frame from left to right; thin winter mist drifts slowly over the water; the low sun shimmers on small ripples. Keep the people, faces, clothes, boats and colours exactly as in the image. Photorealistic documentary footage, natural golden-hour light, soft winter haze, subtle film grain, real-time speed. Sound: soft river water lapping, distant gull calls, one faint temple bell far away; no speech, no music. No text, letters, numbers, logos or watermarks anywhere in the frame.
```

#### Shot 2 · Morning dip — start frame: R06

```text
Animate this photograph as one slow, calm cinematic shot. Camera: locked low behind the pilgrim at water level, with a very slow, gentle rise. Motion: the pilgrim slowly raises the brass lota with both hands and pours a thin, steady stream of water that catches the sunlight and falls back into the river; circular ripples spread outward around him; light mist rises off the cold water; the rising sun glows ahead. His back stays to the camera, his face is never shown. Keep the person, dhoti, lota and colours exactly as in the image. Photorealistic documentary footage, natural sunrise light, soft winter haze, subtle film grain, real-time speed. Sound: water pouring and splashing gently, soft river sounds, a distant murmur of morning prayers with no clear words; no music. No text, letters, numbers, logos or watermarks anywhere in the frame.
```

#### Shot 3 · Akhara camp — start frame: H04

```text
Animate this photograph as one slow, calm cinematic shot. Camera: slow, smooth dolly forward following the line of sadhus from behind, steady like a gimbal, no cuts. Motion: the fully clothed sadhus in saffron shawls and turbans keep walking calmly away from the camera across the sand; the tall plain saffron flags ripple in the wind; dust and dhuni smoke drift slowly through the warm backlight. Faces stay turned away. Keep the people, clothes, trident, flags and colours exactly as in the image. Photorealistic documentary footage, late-afternoon golden light, soft haze, subtle film grain, real-time speed. Sound: footsteps on sand, flags flapping in the wind, a distant conch shell; no speech, no music. No text, letters, numbers, logos or watermarks anywhere in the frame; the flags stay plain.
```

#### Shot 4 · Sunset on the pontoon bridge — start frame: C02

```text
Animate this photograph as one slow, calm cinematic shot. Camera: locked-off wide shot with a very slow drift to the right, no shake, no cuts. Motion: the silhouetted pilgrims keep walking across the long steel pontoon bridge at an unhurried pace, some carrying bundles; the golden sun sinks a little lower and its reflection shimmers on the river; a few birds fly across the sky far away. Keep the bridge, the silhouettes and the colours exactly as in the image. Photorealistic documentary footage, natural golden sunset light, soft winter haze, subtle film grain, real-time speed. Sound: gentle river water under the bridge, soft footsteps on steel plates, a light evening breeze; no speech, no music. No text, letters, numbers, logos or watermarks anywhere in the frame.
```

#### Shot 5 · Evening aarti — start frame: R01

```text
Animate this photograph as one slow, calm cinematic shot. Camera: slow, smooth sideways slide from left to right along the riverside platform, steady, no cuts. Motion: the priests swing the large multi-tiered brass lamps in slow, wide circles together; the flames flicker and leave soft trails of light; sparks and incense smoke rise into the dusk sky; the devotees watch with folded hands and barely move; the lamp light reflects on the dark river. Keep the people, faces, lamps and colours exactly as in the image. Photorealistic documentary footage, warm firelight against a deep blue dusk, subtle film grain, real-time speed. Sound: temple bells ringing, a conch shell, small cymbals, crackling flames; no singing with words, no music track. No text, letters, numbers, logos or watermarks anywhere in the frame.
```

#### Shot 6 (optional) · The tent city at night — start frame: H02 (or L14)

```text
Animate this photograph as one slow, calm closing shot. Camera: very slow aerial pull-back and rise, smooth like a drone, no cuts. Motion: the warm lights of the tent city twinkle softly; small lights move slowly along the sand roads and across the two illuminated pontoon bridges; thin mist drifts over the dark river; the last orange glow fades on the horizon. Keep the lower third of the frame calm and dark so a title can be added later. Keep the layout, bridges and colours exactly as in the image. Photorealistic documentary footage, night light, deep indigo sky, subtle film grain, real-time speed. Sound: quiet night wind, very distant bells and a soft hum of a crowd far away; no speech, no music. No text, letters, numbers, logos or watermarks anywhere in the frame.
```

## 4. If a shot comes out wrong

| Problem | Fix |
|---|---|
| Faces or hands melt or change | Add "faces stay turned away and out of focus" or pick a start image with fewer close faces. |
| Too much happens at once | Delete one motion from the prompt; keep the camera move plus one main action. |
| Camera cuts to a new angle | Keep "no cuts" and "one shot"; regenerate. |
| Text or numbers appear | Regenerate; never fix it by asking for different text. |
| Colours shift between shots | Grade all clips together in the editor (same warm LUT). |
| Need a vertical Reel (9:16) | Generate the start images again at 9:16 and set Flow to 9:16; same prompts work. |
