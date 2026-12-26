# Mec Encoder

**English** · [Português](README.pt-BR.md)

![Mec Encoder: convert, cut and download video, with the Cutter open](docs/screenshots/hero.png)

A fast video tool for Windows, made for short-form video editors: **convert, cut and download** in one app.
Built with **Rust** (Tauri 2) and **FFmpeg**, encoding with **NVIDIA NVENC**. It also has a **command line**, a **jobs folder** for scripts and a **browser extension**.

**[Download the latest version](https://github.com/mechugo/Mec-Encoder/releases/latest)** · Windows 10/11, 64-bit

[Features](#features) · [Command line](#command-line) · [Automation](#automation) · [Browser extension](#browser-extension) · [Build from source](#build-from-source) · [Privacy](#privacy)

## Install

| File | What it is |
|---|---|
| `MecEncoder_x.y.z_x64.msi` | Installer |
| `MecEncoder_x.y.z_x64_portable.zip` | Portable: unzip and open `Mec Encoder.exe` |

- FFmpeg comes bundled.
- The app is not code-signed yet, so Windows may show "Windows protected your PC" the first time. Click **More info › Run anyway**.
- The portable version needs the [WebView2 runtime](https://developer.microsoft.com/microsoft-edge/webview2/), which Windows 11 and most Windows 10 PCs already have. The installer gets it for you if it is missing.
- NVENC needs an NVIDIA GPU. Without one, Mec Encoder uses the CPU, which is slower.
- The Download tab fetches [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [Deno](https://deno.com) the first time you use it (about 60 MB).
- When a new version is out, an **Update** button appears at the top of the app. Your queue, presets and settings are kept.

## Features

### Convert

![Convert: an iPhone HDR video, Original and Output side by side](docs/screenshots/convert.png)

- Turns iPhone footage into a **constant frame rate** (for example 59.94 fps), keeping bitrate and quality.
- Converts **iPhone HDR (HLG) to Rec. 709** with real tone mapping, automatically when the video is HDR.
- **Matches the camera file** when you want: codec (H.264 or H.265), chroma (4:2:2), bit depth, frame rate and container (MP4 or MOV) on Source, with PCM audio and timecode copied. Other codecs, such as ProRes, come out as H.265.
- 4:2:2 is encoded on the GPU only with an RTX 50 card. Other cards use the CPU for it, which is slower.
- Creates **proxies** at 25%, with automatic suffix and subfolder.
- **Audio** (WAV, MP3, AAC, FLAC), **images** (JPG, PNG, WebP) and **video to GIF** (width, fps, quality, loop).
- **Queue where each video keeps its own preset.** Drop files or whole folders and render one video or the whole queue.
- **Compare** shows the original and the output side by side before you render.
- **Presets** you can create, share and import from Shutter Encoder (`.enc`).
- When the queue finishes, it can put the PC to sleep or shut it down.

### Cut

![Cutter: two cuts on the timeline](docs/screenshots/cutter.png)

- Mark one or many cuts on the timeline (<kbd>I</kbd>, <kbd>O</kbd>, <kbd>S</kbd>), **frame-exact**, saved separate or joined.
- **Export** saves just your cuts, without a preset: resolution, fps, bitrate and audio follow the original, re-encoded in H.264 or H.265. The file goes next to the original with `_corte` in the name.
- **Go to Convert** takes the cuts to the Convert tab to use a preset.
- **Crop** the picture in the same place.
- Play the result skipping what was cut, with loop, speed, waveform and timeline zoom.
- The cutting, timeline and playback shortcuts can be changed in Settings.

### Download

![Download: quick download from Ctrl+C, ready for the web](docs/screenshots/download.png)

- **Quick download** takes the link you copied and downloads it in the best quality, no questions asked.
- **Ready for the web** by default (H.264 + AAC), so the video goes straight to WhatsApp and social media.
- Audio only in WAV, M4A, MP3 or FLAC, or straight to GIF.
- Choose quality, subtitles, thumbnail, only a section, several links or a playlist.
- Sign in to Instagram, YouTube, X, Facebook or TikTok for posts that need your account. The session stays on your PC.
- Pending downloads come back when you reopen the app.

<p>
  <img src="docs/screenshots/rendering.png" width="49%" alt="Rendering the queue with NVENC">
  <img src="docs/screenshots/gif.png" width="49%" alt="Video to GIF">
</p>

The interface comes in 10 languages: English, Portuguese, Spanish, French, German, Italian, Japanese, Korean, Russian and Chinese. It starts in the language of your system, or in English if yours is not on the list, and you can change it in Settings. Themes: Studio, dark, light, OLED, or follow the system.

## Command line

`mec.exe` converts without opening the app, with the same presets and the same engine. It is in the `bin` folder next to the app, and **Settings › Automation › Copy path** copies its full path.

It is not added to the PATH, so in PowerShell create a shortcut for the session first (adjust the path for the portable version):

```powershell
Set-Alias mec "C:\Program Files\Mec Encoder\bin\mec.exe"

# a whole folder with the RAW preset
mec convert "D:\Footage\iPhone" --preset RAW

# proxies straight into another folder, one JSON line per event
mec convert IMG_4821.MOV --preset Proxy --out D:\Proxies --no-subfolder --json

# only a section
mec convert C0579.MP4 --preset RAW --trim 00:00:10-00:00:42
```

| Command | What it does |
|---|---|
| `mec presets [--json]` | Lists the presets, the same ones as in the app |
| `mec probe <file> [--json]` | Shows the details of a file |
| `mec engine [--json]` | Shows the FFmpeg and the graphics card it found |
| `mec convert <files or folders> --preset <name>` | Converts |
| `mec help` | Shows every option (in Portuguese for now; the list below is the same, in English) |

<details>
<summary>Options of <code>mec convert</code></summary>

| Option | What it does |
|---|---|
| `-p`, `--preset <name or id>` | Preset (required) |
| `-o`, `--out <folder>` | Save to this folder instead of the original's folder |
| `--keep-tree` / `--flat` | With `--out`: repeat the source subfolders, or put everything directly in the folder |
| `--suffix <text>` / `--no-suffix` | File name suffix |
| `--subfolder <name>` / `--no-subfolder` | Subfolder for the output |
| `--trim <start>-<end>` | Only a section, in seconds or `HH:MM:SS`. Repeat it for several sections, one file each |
| `--join` | With several `--trim`: join them into one file |
| `--delete-source` / `--keep-source` | Move the original to the Recycle Bin after checking the result, or never delete it |
| `-j`, `--parallel <n>` | Videos at the same time (1 to 3, default 1) |
| `--cpu` | Do not use the graphics card |
| `--dry-run` | Only show what it would do |
| `--json` | One JSON line per event: start, progress, done, error, summary |

Exit code: `0` everything worked, `1` a file failed, `2` wrong command or nothing to do.

</details>

## Automation

**Jobs folder.** Drop a `.json` in `%APPDATA%\com.hugomec.mecencoder\jobs` and it goes to the queue and renders by itself while the app is open:

```json
{
  "files": ["D:\\Footage\\IMG_4821.MOV", "D:\\Footage\\Card B"],
  "preset": "RAW",
  "outputFolder": "D:\\Renders"
}
```

| Optional key | Example |
|---|---|
| `keepTree` | `true` repeats the source subfolders |
| `suffix` | `"_web"`, or `false` for none |
| `subfolder` | `"proxy"`, or `false` for none |
| `trim` | `[12.5, 40]`, or several sections: `[[0, 5], [12, 20]]`. Seconds only, as numbers |
| `join` | `true` joins the sections into one file |
| `deleteSource` | `true` moves the original to the Recycle Bin |

- `"start": false` only adds the files to the queue and waits for you to render.
- `<name>.status.json` shows the progress. The `.json` itself moves to `running` and then to `done` or `failed` (or to `queued` with `"start": false`).

**Watch folders.** Add a folder in **Settings › Watch folders** and pick a preset: new files that land there are converted by themselves while the app is open. Subfolders are not watched, and files that were already there are left alone.

## Browser extension

Sends the video you are watching, or a link you copied, to Mec Encoder without leaving the browser. The menu shows which link it will use: one you just copied comes first, and you can switch to the open page.

- From the toolbar icon, the right-click menu or an optional button on top of videos.
- Video, only the audio or GIF, or open the app to choose the quality.
- Hide the button on some sites, or turn the extension off completely on others.

It needs Mec Encoder on the same PC. Open the app once so it can connect to the browser.

- **Firefox** (140 or newer): click **Install extension** in the Download tab and confirm in Firefox.
- **Chrome and Edge** (120 or newer): [download the source code](https://github.com/mechugo/Mec-Encoder/archive/refs/heads/main.zip), unzip it and run `python browser/build.py` in that folder (needs [Python](https://www.python.org)). Then open `chrome://extensions` or `edge://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the `browser/dist/chromium` folder.

## Build from source

You need [Rust](https://rustup.rs) with the [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/), [Node.js](https://nodejs.org) and, for the player engine, MinGW and the FFmpeg development files. The [build workflow](.github/workflows/build.yml) has every step, from FFmpeg to the installer.

| Folder | What is inside |
|---|---|
| `core/` | Engine in Rust: presets, FFmpeg, cuts and downloads |
| `cli/` | The `mec` command line |
| `app/` | The Tauri app, its interface (`app/ui`, plain JavaScript) and the player engine in C (`app/viewer`) |
| `link/`, `browser/` | The bridge to the browser and the extension |

```powershell
cargo test -p mec-core --features serde   # needs ffmpeg in the PATH
cd app
npx @tauri-apps/cli@2 build               # needs app/bin filled as in the workflow
```

To look at the interface without building anything, open `app/ui/index.html` in a browser: it runs in demo mode with sample videos.

## Privacy

Your videos are converted on your PC and are not uploaded anywhere. There is no telemetry.

The app goes online only to:

- read and download the links you ask for, and open a site's sign-in page when you choose to sign in;
- get and update the downloader;
- check for new versions and download them (turn off the automatic check with **Show new versions** in Settings);
- find the Firefox extension when you click to install it.

The extension only sends the link to the app on the same PC. Presets, queue, settings and site sign-ins are saved in `%APPDATA%\com.hugomec.mecencoder`, and sign-ins are used only to download from those sites.

Download only videos you have the right to use.

## Credits

Inspired by [Shutter Encoder](https://github.com/paulpacifico/shutter-encoder) by Paul Pacifico. Mec Encoder is a new app and contains none of its code.
Bundles [FFmpeg](https://ffmpeg.org) (GPL build by [BtbN](https://github.com/BtbN/FFmpeg-Builds)). Inter and JetBrains Mono typefaces (SIL Open Font License). Made by [@hugoeditor_](https://x.com/hugoeditor_).

See the [changelog](CHANGELOG.md) for what is new in each version.
