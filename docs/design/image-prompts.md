# Image prompts — Magh Mela site

Ready-to-paste prompts for **photorealistic placeholder images** (ChatGPT / GPT-Image, Gemini / Imagen,
Flux, Midjourney, Firefly, etc.). **Each grey block is complete:** scene, style, what to avoid and the
size are all inside it. Copy one block, paste it, generate. Nothing to add before or after.

Updated 2026-12-06. Research sources at the end.

> **Before you use them** (DESIGN.md §3.6, gap **G-01**):
> - AI images are **placeholders**. Replace them with real, licensed photos before launch, above all
>   for real temples/ghats and for "People" / "Chronicles".
> - Never present an AI image as a real person or real event. If one ships, its caption says "Illustrative image".
> - Save each image with the **file name shown** above its block.

## 1. How many images

| Area | Page / component | Images | Status |
|---|---|---|---|
| **Landing page** | Hero (5 slides), Worlds (4), Interests (6), Featured story (1), Map teaser (1), Closing banner (1), Bells art (1) | **14 photos + 1 art** (+1 mobile hero) | In code today (`lib/content/home.ts`) |
| Landing (optional) | Own wide hero slides 2–5 instead of re-cropped world cards | +4 | Better hero quality |
| Sacred Sites | `/places/[slug]`, 8 places | 8 | Needs an `image` field in `Place` |
| Snan Parva Calendar | Index + 6 snan days | 7 | Needs an `image` field |
| Pilgrim's Handbook | Index + 4 guides | 5 | Needs an `image` field |
| Planned pages | Stays, Essentials, Living Rituals (6), People (6), Chronicles (2) | 16 | Pages not built yet |
| **Total** | | **≈ 52** | |

**After generating:** put the PNG in `assets/images/`, run `python -I scripts/images/archive-originals.py ../maaghmela-originals-png` (makes a WebP original, moves the PNG out of the repo), add it to `MAP` in `scripts/images/optimise-photos.py` and run `python -I scripts/images/optimise-photos.py` (the imports keep
working), check text contrast on the brightest hero slide, and update the `alt` text in `lib/content/home.ts`
if the picture differs from it.

## 2. Landing page
#### L01 · Hero slide 1 — desktop
File: original in `assets/images/`, mapped in `scripts/images/optimise-photos.py` · This is the LCP image, generate at full size.

```text
Wide sunrise view across the Triveni Sangam at Prayagraj. In the left third, an elderly sadhu in a saffron woollen shawl, seen in three-quarter view from behind, stands on the sand looking out over the confluence. Wooden rowing boats with small saffron flags float on calm water, a flock of white gulls wheels low over the river, distant pilgrims bathe at the water's edge, light winter mist, low sun just above the horizon, long warm reflections. Keep the main subject inside the central horizontal band so a very wide 16:5 crop still works, and keep the lower third calm and slightly darker for a headline. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 2560×1440 pixels.
```

#### L01m · Hero slide 1 — mobile
File: original in `assets/images/`, mapped in `scripts/images/optimise-photos.py` (for the 4:5 phone crop).

```text
Sunrise at the Triveni Sangam at Prayagraj, vertical composition. An elderly sadhu in a saffron woollen shawl, seen in three-quarter view from behind, stands on the sand in the upper-middle of the frame looking over the confluence. Wooden rowing boats with small saffron flags on calm water, a flock of white gulls low over the river, light winter mist, low sun near the horizon. Keep the bottom 40% calm and slightly darker for a headline. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### L02 · World card — Triveni Sangam
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
High aerial drone view of the Triveni Sangam at dusk: the greener Yamuna meeting the paler Ganga in a visible colour line, dozens of wooden boats clustered at the confluence, pilgrims along the sandy banks, a steel pontoon bridge crossing the river, soft orange sky reflected in the water. Keep the bottom 40% of the frame calm for a title. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### L03 · World card — Kalpvas (also hero slide 3)
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Evening in a Kalpvasi camp on the Sangam sandbank: neat rows of white canvas tents with red borders, a small tulsi plant in a clay pot and a patch of sprouting barley in front of one tent, warm lantern light glowing through the canvas, an elderly couple in shawls seen from behind sitting on a straw mat, thin wood smoke, deep blue twilight sky. Keep the bottom 40% of the frame calm for a title. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### L04 · World card — Akharas (also hero slide 4)
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Inside an akhara camp at the Magh Mela: a group of sadhus in saffron turbans and saffron woollen shawls, fully clothed, sitting around a smoking dhuni fire, a tall trident and plain saffron flags on bamboo poles behind them, rudraksha beads, ash on foreheads, warm late-afternoon light through dust and smoke. Faces partly turned away or softly out of focus. Keep the bottom 40% of the frame calm for a title. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### L05 · World card — Mela City (also hero slide 2)
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Night aerial view of the Magh Mela tent city on the riverbank at Prayagraj: a vast grid of glowing tents divided by straight sand roads, lines of warm street lights, two illuminated pontoon bridges across the dark river, faint mist, deep indigo sky with the last orange glow on the horizon. Keep the bottom 40% of the frame calm for a title. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### L06 · Interest — Spiritual Journeys
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Barefoot pilgrims in shawls walking in a line across the sand toward the river at dawn, one woman carrying a cloth bundle on her head, long shadows, mist over the water. Simple composition with one clear group. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 800×600 pixels; one clear subject that still reads at thumbnail size.
```

#### L07 · Interest — Rituals & Practices
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Close-up of two weathered hands releasing a leaf-bowl diya filled with marigold petals onto the river at dawn, the small flame reflected in rippling water, shallow depth of field. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 800×600 pixels; one clear subject that still reads at thumbnail size.
```

#### L08 · Interest — Culture & Arts
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
A bhajan group in a canvas pandal at the Magh Mela: an elderly man playing a harmonium, another with a dholak and small cymbals, marigold garlands hanging, warm tungsten light, faces softly lit, candid moment. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 800×600 pixels; one clear subject that still reads at thumbnail size.
```

#### L09 · Interest — People & Communities
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
A community bhandara at the Magh Mela: volunteers in shawls serving khichdi from large brass vessels onto leaf plates for pilgrims seated in long rows on mats, steam rising, warm morning light. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 800×600 pixels; one clear subject that still reads at thumbnail size.
```

#### L10 · Interest — The Mela City
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Pilgrims in colourful shawls crossing a long steel pontoon bridge over the Ganga with bundles and bags, plain saffron flags along the railings, tents on the far bank, soft morning haze. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 800×600 pixels; one clear subject that still reads at thumbnail size.
```

#### L11 · Interest — Sacred Geography
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Top-down aerial of the confluence where a greener river meets a paler river, forming a sharp curving colour line, a few tiny wooden boats for scale, sandbank texture on one side, clean graphic composition. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 800×600 pixels; one clear subject that still reads at thumbnail size.
```

#### L12 · Featured story — People of the Mela (illustrative only)
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Intimate portrait of an elderly sadhu with a long white beard, sandalwood tilak and rudraksha mala, wearing a saffron woollen shawl, placed in the right half of the frame, warm side light from the right; the left half falls into deep shadow that fades to dark maroon. Calm gaze past the camera. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1200×1500 pixels.
```

#### L13 · Map teaser — Explore the Mela City
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Clean top-down aerial photograph of the Magh Mela grounds in daylight: sandy sectors laid out in a grid of tents, straight sand roads, three pontoon bridges crossing the river, the confluence at one edge. Soft even midday light, muted low-contrast colours, no strong shadows, plenty of calm sand area so map pins drawn on top stay readable. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 3:2 landscape, 1800×1200 pixels.
```

#### L14 · Closing banner + hero slide 5 — Tents at dusk
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Panoramic view of the Magh Mela tent city at dusk: rows of tents stretching to the horizon, tall plain saffron flags on bamboo poles silhouetted against an orange-to-violet sky, first lamps glowing in the tents, thin mist over the sand. Keep all the interest in a horizontal band across the middle of the frame so a very wide 16:4 crop works. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 2560×1440 pixels.
```

#### L15 · Calendar card — Bells (cut-out art)
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`) · Remove the magenta background afterwards (transparent PNG).

```text
Three hanging brass temple bells of different sizes on a red cotton thread with one marigold flower, centred, isolated on a plain flat pure magenta (#FF00FF) background with no shadow and no gradient, for easy cut-out. Style: photorealistic studio product photograph, soft even light, sharp detail, true-to-life brass and fabric texture. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1024×1024 pixels.
```

### Optional — dedicated wide hero slides 2–5
Use these if you want sharper hero slides than the re-cropped 4:3 world cards. Wiring them needs a small code change in `lib/content/home.ts`.

#### H02 · Hero slide 2 — Mela City
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Very wide night aerial of the Magh Mela tent city on the riverbank at Prayagraj: a vast grid of glowing tents and straight sand roads, two illuminated pontoon bridges across the dark river, horizon in the upper third, faint mist, deep indigo sky with a last orange glow. Keep the lower third calm and slightly darker for a headline. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 2560×1440 pixels.
```

#### H03 · Hero slide 3 — Kalpvasi camps
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Wide eye-level view down a long sand lane between rows of white canvas Kalpvasi tents with red borders at twilight, tulsi plants and small barley patches outside the tents, lanterns glowing through canvas, an elderly couple in shawls walking away from the camera, thin wood smoke. Keep the lower third calm and slightly darker for a headline. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 2560×1440 pixels.
```

#### H04 · Hero slide 4 — Akhara camps
File: `assets/images/` (any name; mapped in `scripts/images/optimise-photos.py`)

```text
Wide view of an akhara camp entrance at the Magh Mela in late-afternoon light: tall plain saffron flags on bamboo poles, a large trident, a line of fully clothed sadhus in saffron shawls and turbans walking away from the camera through dust and smoke. Keep the lower third calm and slightly darker for a headline. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 2560×1440 pixels.
```

## 3. Sacred Sites — `/places/[slug]`

> These are **real buildings**; AI will get the architecture wrong. Use only as short-term placeholders and replace with real licensed photos (own shoot or Wikimedia Commons with the licence recorded).

#### P01 · Triveni Sangam
File: `assets/places/triveni-sangam.png`

```text
Wooden boats gathered at the Triveni Sangam at sunrise, pilgrims standing waist-deep offering water to the sun from brass lotas, white gulls overhead, light mist on the water. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P02 · Bade Hanuman Mandir (Lete Hanuman)
File: `assets/places/bade-hanuman-mandir.png`

```text
Devotees carrying marigold garlands and red-orange sindoor offerings queueing at a temple entrance beside an old fort wall near the Sangam at Prayagraj, early morning light, brass bells hanging above the doorway. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P03 · Akshayvat & Patalpuri
File: `assets/places/akshayvat-patalpuri.png`

```text
An ancient banyan tree with thick aerial roots inside an old sandstone fort courtyard, red threads tied around the roots, soft morning light, a few pilgrims standing at a respectful distance. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P04 · Saraswati Ghat
File: `assets/places/saraswati-ghat.png`

```text
Wide stone steps of a modern ghat on the Yamuna at Prayagraj in the evening, people sitting on the steps, small wooden boats moored, warm lamps reflected in the water. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P05 · Mankameshwar Mandir
File: `assets/places/mankameshwar-mandir.png`

```text
A small white Shiva temple on the bank of the Yamuna at dawn, a Shiva lingam decorated with bel leaves and flowers in the foreground, devotees pouring water over it. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P06 · Shankar Viman Mandapam
File: `assets/places/shankar-viman-mandapam.png`

```text
A tall four-storey South-Indian vimana-style white temple standing above the Ganga floodplain at sunset, pilgrims walking on a sandy path toward it. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P07 · Alopi Devi Mandir
File: `assets/places/alopi-devi-mandir.png`

```text
Inside a busy temple, devotees offering prayers before a decorated wooden swing (palna) draped in red cloth and marigolds, warm lamp light, no idol visible. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### P08 · Nagvasuki Mandir
File: `assets/places/nagvasuki-mandir.png`

```text
An old stone riverside temple at Daraganj above the Ganga, carved stone serpents on the doorway, devotees climbing the steps carrying milk and flowers. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

## 4. Snan Parva Calendar — `/snan-dates`

#### S00 · Calendar index
File: `assets/snan/snan-dates.png`

```text
A long line of pilgrims at the water's edge of the Sangam at first light, wrapped in shawls with folded hands, wooden boats and white gulls behind, wide calm composition. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### S01 · Makar Sankranti
File: `assets/snan/makar-sankranti.png`

```text
Pilgrims taking a dip at the Sangam on a cold sunny winter morning, a few colourful kites in the sky, a leaf plate of sesame-jaggery laddoos and khichdi on the sand in the foreground. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### S02 · Paush Purnima
File: `assets/snan/paush-purnima.png`

```text
Morning after a full-moon night: a pilgrimage priest tying a sacred red thread on an elderly Kalpvasi's wrist outside a white tent, a freshly sown patch of barley beside them. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### S03 · Mauni Amavasya
File: `assets/snan/mauni-amavasya.png`

```text
Dense pre-dawn fog over the Sangam on a moonless morning, silent pilgrims walking toward the water carrying small oil lamps, mostly silhouettes, deep blue and gold tones. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### S04 · Basant Panchami
File: `assets/snan/basant-panchami.png`

```text
Pilgrims dressed in yellow and saffron at the riverbank, garlands of yellow marigolds, a small bunch of mustard flowers on a brass plate, bright soft morning sun. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### S05 · Maghi Purnima
File: `assets/snan/maghi-purnima.png`

```text
A full moon rising over the Sangam at dusk, many floating leaf-bowl diyas drifting on the river, a Kalpvasi family rolling up a straw mat outside their tent in the foreground. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### S06 · Maha Shivratri
File: `assets/snan/maha-shivratri.png`

```text
A Shiva lingam at a riverside shrine covered in bel leaves, milk and white flowers, oil lamps glowing, devotees with folded hands in the background at night. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

## 5. Pilgrim's Handbook — `/guides`

#### G00 · Handbook index
File: `assets/guides/handbook.png`

```text
Flat-lay on fine river sand: a folded woollen shawl, a brass lota, a steel water bottle, a small torch, a cloth bag, a string of rudraksha beads and one marigold, neatly arranged. Style: photorealistic top-down flat-lay photograph, soft natural morning light, warm colour grade with saffron, marigold, sand-beige and deep maroon tones, true-to-life textures, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### G01 · The Kalpvas Vow
File: `assets/guides/kalpvas.png`

```text
Inside a Kalpvasi tent: straw spread on the floor, a simple bed roll, an earthen water pot, a tulsi plant at the open entrance, an elderly woman in a white shawl reading a prayer book by daylight. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### G02 · Journey to Prayagraj
File: `assets/guides/getting-there.png`

```text
Pilgrims with bundles and bags walking along a wide sand road toward the Mela area, buses parked far in the distance, rows of tents and plain saffron flags ahead, morning haze. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### G03 · Mela Etiquette & Packing
File: `assets/guides/guidelines.png`

```text
Flat-lay of winter pilgrimage essentials on a cotton cloth: warm socks, a woollen cap, a shawl, a torch, a medicine pouch, a steel tiffin, a small towel, slippers and a cloth bag. No documents, cards or phones. Style: photorealistic top-down flat-lay photograph, soft natural morning light, warm colour grade with saffron, marigold, sand-beige and deep maroon tones, true-to-life textures, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### G04 · Safety Desk
File: `assets/guides/help.png`

```text
A volunteer in a bright reflective jacket guiding an elderly pilgrim couple along a busy Mela road, a help-desk tent with a plain green cross sign behind them, calm reassuring mood. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

## 6. Phase 2 — planned pages

#### X01 · Camps & Stays
File: `assets/guides/stay.png`

```text
Interior of a comfortable tent cottage at the Magh Mela: wooden bed with warm quilts, a rug on the floor, a small table with a lamp, canvas walls lit warmly, the door flap open to a misty river view. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### X02 · On-Ground Essentials
File: `assets/guides/facilities.png`

```text
A row of steel drinking-water taps on the Mela grounds with pilgrims filling bottles and brass lotas, a medical help tent with a plain green cross in the background, morning light. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### R01 · Living Rituals — Evening aarti
File: `assets/experiences/aarti.png`

```text
Priests performing evening aarti with large multi-tiered brass lamps on a riverside platform at the Sangam, smoke and sparks in the air, devotees watching, dusk. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### R02 · Living Rituals — Deep daan
File: `assets/experiences/deep-daan.png`

```text
Hands releasing leaf-bowl lamps onto the dark river at night, many small lamps drifting away across the water. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### R03 · Living Rituals — Pravachan
File: `assets/experiences/pravachan.png`

```text
A saint giving a discourse in a large canvas pandal, rows of listeners seated on durries, warm light, the saint seen from behind the audience. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### R04 · Living Rituals — Boat ride with gulls
File: `assets/experiences/boat-gulls.png`

```text
Pilgrims in a wooden rowing boat feeding a cloud of white gulls at the Sangam, bright morning sun. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### R05 · Living Rituals — Sankalp with a purohit
File: `assets/experiences/sankalp.png`

```text
A teerth purohit with an old cloth-bound record book reading a family lineage to a pilgrim family seated on a mat under a large parasol. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### R06 · Living Rituals — Morning dip
File: `assets/experiences/morning-dip.png`

```text
A pilgrim in a dhoti standing waist-deep in the river offering water from a brass lota to the rising sun, back to the camera. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

**People** — illustrative only; real, consented portraits before launch.

#### E01 · People — Sadhu
File: `assets/people/sadhu.png`

```text
Portrait of an elderly sadhu in a saffron shawl sitting cross-legged beside a smoking dhuni fire, holding a rudraksha mala, looking toward the river, warm afternoon light. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### E02 · People — Kalpvasi couple
File: `assets/people/kalpvasi-couple.png`

```text
An elderly Kalpvasi couple in woollen shawls sitting together outside their white tent beside a tulsi plant, warm morning light. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### E03 · People — Boatman
File: `assets/people/boatman.png`

```text
A boatman rowing a wooden boat at the Sangam, weathered hands on the oar, white gulls behind, morning light. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### E04 · People — Flower seller
File: `assets/people/flower-seller.png`

```text
A woman selling marigold garlands and leaf-bowl diyas from a wide basket at the riverbank, soft morning light. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### E05 · People — Volunteer
File: `assets/people/volunteer.png`

```text
A volunteer in a reflective jacket handing a cup of hot tea to an elderly pilgrim on a cold misty morning. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### E06 · People — Teerth purohit
File: `assets/people/purohit.png`

```text
A pilgrimage priest seated on a wooden takht under a large parasol at the riverbank, sandalwood paste, flowers and prayer items arranged in front of him. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### C01 · Chronicles — Dawn in the tent city
File: `assets/stories/dawn-tent-city.png`

```text
Wide view of the Magh Mela tent city waking up at dawn, smoke from cooking fires rising, people walking between rows of tents, mist over the river beyond. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

#### C02 · Chronicles — Sunset on the pontoon bridge
File: `assets/stories/pontoon-sunset.png`

```text
Pilgrims on a long steel pontoon bridge silhouetted against a golden sunset over the Ganga. Style: photorealistic documentary travel photograph of the Magh Mela at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm golden-hour colour grade with saffron, marigold, sand-beige and deep maroon tones, soft winter haze, subtle film grain, true-to-life skin and fabric texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 1920×1080 pixels.
```

## Sources (photo research, 2026-12-06)

- Gulls over the Sangam on Paush Purnima, nine pontoon bridges — [The Tribune](https://www.tribuneindia.com/news/india/devotees-bathe-in-freezing-sangam-waters-as-magh-mela-begins-in-prayagraj/)
- Kalpvasi tents, tent city — [iStock](https://www.istockphoto.com/photo/magh-mela-prayagraj-gm1368118713-438183858), [Getty Images](https://www.gettyimages.in/photos/magh-mela-allahabad), [Gulf News](https://gulfnews.com/photos/news/photos-hindu-festival-draws-crowds-to-holy-river-1.1614238566778)
- Aerial tent layout and pontoon work — [Social News XYZ (Jan 2026)](https://www.socialnews.xyz/2026/01/01/prayagraj-preparations-underway-for-magh-mela-2026-gallery-2/), [Social News XYZ (Dec 2025)](https://www.socialnews.xyz/2025/12/17/prayagraj-magh-mela-2026-preparations-gallery/)
- Official gallery (pontoon bridge, sunsets, aarti, aerials) — [Prayagraj Division](https://prayagrajdivision.nic.in/gallery/the-kumbh-mela-magh-mela/)
- Premium tent city interiors — [ETV Bharat](https://www.etvbharat.com/en/offbeat/five-star-comfort-meets-spirituality-at-magh-mela-tent-city-in-prayagraj-enn26011801738)
- CC0 tent-township photo (reusable) — referenced on [Ashram Atlas](https://ashramatlas.com/festivals/magh-mela/)
- Temples — [Shankar Viman Mandapam](https://en.wikipedia.org/wiki/Shankar_Viman_Mandapam), [Nagvasuki Temple](https://en.wikipedia.org/wiki/Nagvasuki_Temple), [Bade Hanuman (Getty)](https://www.gettyimages.com/photos/bade-hanuman-temple)
