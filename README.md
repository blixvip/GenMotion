<h1 align="center">GenMotion</h1>

<p align="center">
  <img src="docs/demo.gif" alt="GenMotion demo film, made in GenMotion" width="100%">
</p>

<p align="center">
  <b>Type an idea. Get a finished motion-graphics video.</b><br>
  GenMotion directs a storyboard, paints every scene with the image model you pick (the best Western <i>and</i> Chinese models), animates kinetic type and graphics over it, and exports a frame-accurate MP4. Runs on your machine. Bring your own API keys.
</p>

<p align="center">
  <a href="https://github.com/blixvip/GenMotion/stargazers"><img src="https://img.shields.io/github/stars/blixvip/GenMotion?style=flat&color=ff5b1f" alt="Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-black" alt="MIT"></a>
  <img src="https://img.shields.io/badge/node-20%2B-black" alt="Node 20+">
  <img src="https://img.shields.io/badge/dependencies-0-black" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/image%20models-17-black" alt="17 image models">
  <a href="https://discord.gg/grokbot"><img src="https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#image-models">Image models</a> ·
  <a href="#directors">Directors</a> ·
  <a href="#motion-library">Motion library</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#add-a-model">Add a model</a>
</p>

<p align="center"><sub>The film above was made in GenMotion. Its storyboard is <a href="web/demo.genmotion.json"><code>web/demo.genmotion.json</code></a> and opens as the starter project. <a href="docs/demo.mp4">Watch the MP4</a>.</sub></p>

<p align="center">🛠 <b>Built in the open</b> · 8 contributors · 8 good first issues · we review PRs within 24h → <a href="https://github.com/blixvip/GenMotion/issues/15"><b>start here</b></a></p>

---

## What it does

1. **Direct.** Describe the video in a sentence. A text model of your choice writes a storyboard: scenes, image prompts, a shared visual look, motion layers, camera moves, transitions and a palette.
2. **Generate.** Every scene's image is painted by the model you choose: Seedream, GPT Image, Nano Banana, Imagen, FLUX, Qwen-Image, Kling, Ideogram, Recraft, Wan, Hunyuan and more. Generate one at a time or all at once, compare takes and keep the best.
3. **Animate.** Kinetic headlines, captions, counters, charts, lower thirds, lists, quotes, call-to-action buttons, liquid glass and logo reveals move over slow camera moves, with film grain and vignette on top.
4. **Export.** One click renders every frame at its exact time and encodes a 1080p H.264 MP4 (16:9, 9:16 or 1:1) with optional music.

Prefer pure motion graphics? Switch to **Motion only** and GenMotion makes a type-and-graphics film with no image model at all.

<p align="center"><img src="docs/studio.png" alt="GenMotion studio: scene list, preview, timeline and inspector" width="100%"></p>

<p align="center"><img src="docs/frames.jpg" alt="Frames from the demo film" width="100%"></p>

## Quick start

You need **Node.js 20+** and **Chrome or Edge** (export uses WebCodecs). There are no dependencies to install.

```bash
git clone https://github.com/blixvip/GenMotion.git
cd GenMotion
npm start            # or: node server/index.mjs --open
```

Open **http://127.0.0.1:4520**, click **API keys**, and paste a key for at least one image model and one text model. That's it.

- Keys are saved to `.env` in the project folder (you can also copy `.env.example` to `.env` and fill it in by hand).
- Keys stay on your computer. The browser only ever sees "saved ••••1234".
- The server binds to `127.0.0.1` by default. Setting `GENMOTION_HOST` to anything else exposes it to your network with no authentication, so anyone on that network can call the API and generate on your keys.
- With no keys at all you can still use the full editor, upload your own images and export. An offline planner writes the storyboard.

## Image models

| Model | Maker | Region | Key | Good at |
|---|---|---|---|---|
| **Seedream 4.0** | ByteDance | 🇨🇳 | `ARK_API_KEY` | 2K–4K output, sharp text, great faces |
| **GPT Image** | OpenAI | 🌍 | `OPENAI_API_KEY` | Long prompts, readable text |
| **Gemini Image (Nano Banana)** | Google | 🌍 | `GEMINI_API_KEY` | Fast, cheap, consistent scenes |
| **Imagen 4** (standard / ultra / fast) | Google | 🌍 | `GEMINI_API_KEY` | Photoreal detail |
| **FLUX 1.1 Pro / Ultra / Kontext** | Black Forest Labs | 🌍 | `BFL_API_KEY` | Cinematic photoreal looks |
| **Qwen-Image** | Alibaba | 🇨🇳 | `DASHSCOPE_API_KEY` | Best-in-class text in images, EN + 中文 |
| **Kling Image** | Kuaishou | 🇨🇳 | `KLING_ACCESS_KEY` + `KLING_SECRET_KEY` | Rich cinematic frames |
| **Ideogram 3.0** | Ideogram | 🌍 | `IDEOGRAM_API_KEY` | Typography, posters |
| **Recraft V3** | Recraft | 🌍 | `RECRAFT_API_KEY` | Design-grade illustration |
| **Wan 2.2** | Alibaba | 🇨🇳 | `DASHSCOPE_API_KEY` | Film-like lighting |
| **Hunyuan Image** | Tencent | 🇨🇳 | `TENCENT_SECRET_ID` + `TENCENT_SECRET_KEY` | Vivid, detailed scenes |
| **CogView-4** | Zhipu AI | 🇨🇳 | `ZHIPU_API_KEY` | Chinese prompts and text |
| **MiniMax Image-01** | MiniMax | 🇨🇳 | `MINIMAX_API_KEY` | Cheap, consistent characters |
| **Stable Image Ultra / Core / SD3** | Stability AI | 🌍 | `STABILITY_API_KEY` | Flexible styles |
| **Grok Imagine** | xAI | 🌍 | `XAI_API_KEY` | Punchy, few refusals |
| **fal.ai** (any model id) | fal | 🌍 | `FAL_KEY` | One key for hundreds of models, incl. Hunyuan, Qwen, Seedream |
| **Replicate** (any model) | Replicate | 🌍 | `REPLICATE_API_TOKEN` | One key for thousands of community models |
| **ImagineArt 2.0** | ImagineArt | 🌍 | `IMAGINE_API_KEY` | One key for ImagineArt image models, handy for scene stills |

Chinese providers default to their **international** endpoints (BytePlus, Alibaba Cloud International, Kling Singapore, minimax.io). Mainland accounts flip one variable each; see `.env.example`.

## Directors

The director is the text model that turns your idea into a storyboard. Any one is enough. **Auto** uses the first one you have a key for.

| Director | Key | Default model |
|---|---|---|
| Claude | `ANTHROPIC_API_KEY` | `claude-sonnet-5-5` |
| GPT | `OPENAI_API_KEY` | `gpt-5-mini` |
| Gemini | `GEMINI_API_KEY` | `gemini-2.5-flash` |
| DeepSeek 🇨🇳 | `DEEPSEEK_API_KEY` | `deepseek-chat` |
| Qwen 🇨🇳 | `DASHSCOPE_API_KEY` | `qwen-plus` |
| Kimi 🇨🇳 | `MOONSHOT_API_KEY` | `kimi-k2-0905-preview` |
| GLM 🇨🇳 | `ZHIPU_API_KEY` | `glm-4.6` |
| MiniMax 🇨🇳 | `MINIMAX_API_KEY` | `MiniMax-M2` |
| Grok | `XAI_API_KEY` | `grok-4` |
| OpenRouter (any model) | `OPENROUTER_API_KEY` | `anthropic/claude-sonnet-5.5` |

Override any default with `<ID>_DIRECTOR_MODEL`, e.g. `DEEPSEEK_DIRECTOR_MODEL=deepseek-reasoner`. Set `GENMOTION_DIRECTOR=kimi` to make one the Auto choice.

## Motion library

Every layer is drawn on a canvas, so the preview and the export match frame for frame. All of them work in 16:9, 9:16 and 1:1.

| Layer | What it does |
|---|---|
| **Headline** | Kinetic title with six reveals: rise, blur, type, split, mask, scale. `*Starred*` words switch to the accent serif. |
| **Subtitle** | Supporting line that blurs in word by word |
| **Kicker** | Small uppercase label with a drawn rule |
| **Captions** | Word-by-word captions with the current word highlighted |
| **Lower third** | Name bar that wipes in with an accent stripe |
| **Counter** | Number that counts up, with prefix, suffix, decimals and a label |
| **Bar chart** | Up to six bars that grow in sequence, with live values |
| **List** | Numbered steps, staggered |
| **Quote** | Serif pull quote with attribution |
| **Chips** | Row of pill tags that pop in |
| **Call to action** | Accent button with a light sweep |
| **Logo** | Letter-by-letter wordmark reveal |
| **Liquid glass** | A glass orb or capsule that drifts across, magnifying and bending whatever is under it, with rim light and a contact shadow |
| **Lens** | A rounded square that sweeps across and inverts what it passes |
| **Frame** | Corner brackets, letterbox, grid or a drawn border |
| **Progress** | Thin progress line |
| **Flash** | Light-leak hit for a beat |

Also included: **8 camera moves** (push, pull, pan left/right, rise, fall, drift, still), **8 transitions** (cut, fade, dip, flash, wipe, slide, zoom, blur), 4 backgrounds (image, animated gradient, grid, solid), 8 palette presets, 6 typefaces, film grain, vignette and per-scene image darkening.

## Using the studio

| | |
|---|---|
| **Write storyboard** | Directs the idea in the box. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> from the idea box. |
| **Generate all images** | Fills every image scene, three at a time. |
| **Scene tab** | Image prompt, model and version, regenerate, upload, earlier takes, camera, transition. |
| **Motion tab** | Add, edit, reorder and remove layers. Times are in seconds from the scene start. |
| **Style tab** | Palette, fonts, grain, vignette, frame rate, the shared image look, music. |
| **Timeline** | Click or drag to scrub. Drag a clip's right edge to change its length. |
| **Scene list** | Drag to reorder. Drop an image on the preview to use it in the selected scene. |
| **Keys** | <kbd>Space</kbd> play · <kbd>←</kbd>/<kbd>→</kbd> frame step (<kbd>Shift</kbd> = 1 s) · <kbd>↑</kbd>/<kbd>↓</kbd> scene · <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> undo/redo |

Projects autosave to `library/projects/`, and every generated image is kept in `library/images/` with its prompt and model. Provider links expire, so images are always downloaded. **Projects → Save .json** exports a portable storyboard.

## How it works

```
idea ──► director (any text model) ──► storyboard.json ──► image models ──► library/
                                              │                                │
                                              ▼                                ▼
                               canvas renderer (same code for preview and export)
                                              │
                                              ▼
                        WebCodecs H.264 + AAC ──► mp4-muxer ──► MP4
```

- **`server/`** is a zero-dependency Node server. It keeps keys server-side, calls the providers, polls async jobs (FLUX, DashScope, Kling, Hunyuan, Replicate), signs Kling (JWT) and Tencent (TC3-HMAC-SHA256) requests, and downloads results into the library. It binds to `127.0.0.1` and refuses requests from other hosts or other sites' pages.
- **`web/engine/storyboard.mjs`** defines and validates the storyboard. The server uses it to clean up director output, so a sloppy model can't break the editor.
- **`web/engine/render.mjs` + `layers.mjs`** draw a frame as a pure function of `(storyboard, time)`.
- **`web/engine/export.mjs`** steps through every frame, encodes with WebCodecs and muxes in the browser. Nothing is screen-recorded, so a slow machine gives a slower export, never a choppier one. A 17-second 1080p film exports in about 6 seconds on a mid-range PC.

## Add a model

One file in `server/providers/image/`, one line in `server/providers/index.mjs`:

```js
import { request, ProviderError } from '../util.mjs';

export default {
  id: 'mymodel', name: 'My Model', maker: 'Me', region: 'global',
  keys: ['MYMODEL_API_KEY'], signup: 'https://example.com/keys',
  models: ['v1'], defaultModel: 'v1',
  strengths: 'One line shown under the picker.',
  async generate({ prompt, aspect, model, negative, seed }, { key, signal, fetch }) {
    const data = await request(this.name, 'https://api.example.com/generate', {
      method: 'POST', signal, fetch,
      headers: { authorization: `Bearer ${key('MYMODEL_API_KEY')}` },
      json: { prompt, aspect_ratio: aspect, model }
    });
    if (!data.url) throw new ProviderError(this.name, 'no image in response');
    return { url: data.url };            // or { buffer, mime }
  }
};
```

`request()` handles timeouts and readable errors, `poll()` handles async jobs, and `SIZES` has per-API size tables. Add a test in `test/providers.test.mjs` with a scripted fake of the API.

## Development

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/blixvip/GenMotion?quickstart=1)

The Codespace comes with Node 22 and runs `npm test` on creation. Every test and `npm run check` run without API keys (providers are tested against scripted fakes); keys are bring-your-own and only needed to try real models in the studio. New contributors: see [Your first PR in 10 minutes](CONTRIBUTING.md#your-first-pr-in-10-minutes).

```bash
npm test         # unit tests: every provider against a scripted fake API, storyboard, director, env
npm run check    # end-to-end: starts a throwaway server and drives the HTTP API
npm run dev      # restart on change
```

## Notes

- **Costs** are billed by each provider to your own account. GenMotion adds nothing.
- **Content rules** are the providers'. A refused prompt shows the provider's reason.
- **Model ids move fast.** Every picker accepts the listed versions, and fal.ai / Replicate accept any id you type.

## Community

**Want to send a PR? Join the [blix open source Discord](https://discord.gg/grokbot) first.** It's the one server for everyone contributing to any blixvip repo: questions, ideas, PR discussion, help, and release news.

💬 [Join the Discord](https://discord.gg/grokbot) for questions, help, feedback, and to show what you made. Built a new provider adapter? Open a pull request.

<!-- more-from-blixvip:start -->

<!-- discord-incentive:start -->
### 💬 Why join the Discord first

**[discord.gg/grokbot](https://discord.gg/grokbot)** is the one server for every blixvip repo, and it gets you more than a chat window:

- 🟢 **Claim an issue and it is yours.** Say which one in `#contributors` and it is assigned to you, so two people never build the same thing twice.
- 🏷️ **A contributor role** on the server the moment your first pull request is merged.
- 🗺️ **A say in what gets built.** The roadmap is argued out there before it turns into issues.
- 🙋 **A human to ask.** Stuck on setup, or unsure whether an idea is even wanted? Faster than waiting on an issue thread.
<!-- discord-incentive:end -->

## More from blixvip

| Project | What it does |
| --- | --- |
| **[NullMotion](https://github.com/blixvip/NullMotion)** | Play a finished motion-graphics ad in sync with the rough drafts it grew from. Export the breakdown as MP4. |
| **[MotionClone](https://github.com/blixvip/MotionClone)** | Rebuild any reference video as an editable HyperFrames project and compare it against the original. |
| **[html-anime](https://github.com/blixvip/html-anime)** | Turn a scene prompt into a shot sheet, then have a coding agent draw the film in HTML. No video model. |
| **[easyedit](https://github.com/blixvip/easyedit)** | Type a movie name, get a fan edit: captioned speech cut, then a montage cut to the beat. |
| **[stick](https://github.com/blixvip/stick)** | Free, open-source stick figure animation software for Windows, Linux and the web. |
| **[thumbnail-studio](https://github.com/blixvip/thumbnail-studio)** | A minimal Windows workspace for YouTube thumbnails: ChatGPT beside your references. |
| **[blixtrade](https://github.com/blixvip/blixtrade)** | Open-source core of BLIX, the AI memecoin terminal for Solana, with a public API and MCP server. |

<sub>If one of these helped you, a ⭐ helps other people find it. Follow [@waselyyy](https://x.com/waselyyy) for new drops.</sub>
<!-- more-from-blixvip:end -->

## Contributors

Thank you to everyone who has contributed to GenMotion! New here? Read [CONTRIBUTING.md](CONTRIBUTING.md) and pick a [good first issue](https://github.com/blixvip/GenMotion/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).

<!-- contributors:start -->
Everyone outside the core team who has had a pull request merged, most merged PRs first. Thank you all. 🙏

| | Contributor | PRs | What they shipped |
| --- | --- | ---: | --- |
| <img src="https://github.com/jay23606.png?size=64" width="32" height="32" alt=""> | [@jay23606](https://github.com/jay23606) | 4 | [#20](https://github.com/blixvip/GenMotion/pull/20) Return 400/404 instead of 500 for bad requests to the local API<br>[#25](https://github.com/blixvip/GenMotion/pull/25) Fix timecode readout showing 0:60.0 instead of 1:00.0<br>[#26](https://github.com/blixvip/GenMotion/pull/26) Reuse a scratch canvas for the glass layer snapshot<br>…and [1 more](https://github.com/blixvip/GenMotion/pulls?q=is%3Apr+is%3Amerged+author%3Ajay23606) |
| <img src="https://github.com/agenticsymphony-tech.png?size=64" width="32" height="32" alt=""> | [@agenticsymphony-tech](https://github.com/agenticsymphony-tech) | 2 | [#17](https://github.com/blixvip/GenMotion/pull/17) Part of #11: add a visible focus style for scene cards<br>[#32](https://github.com/blixvip/GenMotion/pull/32) Fix #31: Clamp arrow-key frame stepping to the end of the film |
| <img src="https://github.com/Aaqibhafeezkhan.png?size=64" width="32" height="32" alt=""> | [@Aaqibhafeezkhan](https://github.com/Aaqibhafeezkhan) | 1 | [#18](https://github.com/blixvip/GenMotion/pull/18) Make npm test work on Node 20 |
| <img src="https://github.com/Shourav52.png?size=64" width="32" height="32" alt=""> | [@Shourav52](https://github.com/Shourav52) | 1 | [#33](https://github.com/blixvip/GenMotion/pull/33) Close accent runs before trailing punctuation |
| <img src="https://github.com/baoxiaohanly-cmd.png?size=64" width="32" height="32" alt=""> | [@baoxiaohanly-cmd](https://github.com/baoxiaohanly-cmd) | 1 | [#37](https://github.com/blixvip/GenMotion/pull/37) Strip quotes from values with trailing comments |
| <img src="https://github.com/sx4im.png?size=64" width="32" height="32" alt=""> | [@sx4im](https://github.com/sx4im) | 1 | [#38](https://github.com/blixvip/GenMotion/pull/38) Add ImagineArt as an image provider |

<a href="https://github.com/blixvip/GenMotion/graphs/contributors"><img src="https://contrib.rocks/image?repo=blixvip/GenMotion" alt="Contributors" /></a>
<!-- contributors:end -->

## License

MIT. `web/vendor/mp4-muxer.js` is © Vanilagy, MIT.
