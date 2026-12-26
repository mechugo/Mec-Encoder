# Changelog

## 0.3.17

> **New address:** the project moved to `github.com/mechugo/Mec-Encoder`. Older versions look for updates at the previous address, so **install this version by hand once**. Your queue, presets and settings are kept, and from here on the app tells you about updates as usual.

- **Faster player.** Clicking on the timeline and pressing play show the image sooner, mainly in 4K, and the player no longer gets slower after you go through many videos.
- **Sound in MKV, WebM, TS and AVI.** Playing from the middle of these videos could have no sound or the wrong sound. Fixed.
- **HDR videos play again**, and clicking on the timeline no longer flashes black.
- **New waveform:** blue, with more detail, faster to draw and saved for the next time.
- **Faster separate cuts.** With an NVIDIA card, up to 3 cuts are exported at the same time.
- **Cancel in the Cutter really stops**, and the list of cuts scrolls when there are many of them.
- **Faster downloads.** A video being prepared for the web no longer holds the queue, they are prepared one at a time, and this step is faster with an NVIDIA card.
- **Downloads survive a shutdown.** Pending downloads come back when you reopen the app, and a video that had already finished downloading is reused.
- **Copy link** also for downloads that are queued, running or failed.
- **Browser extension:** a new version comes separately, with a fix for sites with CAPTCHA, a list of sites where it stays off and a language choice.

## 0.3.16

- **TikTok downloads work again with your account.** Videos that need login (for example, age-restricted ones) failed with "HTTP Error 403: Forbidden" even after logging in. The cause was a single anti-bot cookie from TikTok that only works in the login window's browser; sent by the downloader, TikTok blocked everything. The app now sends your TikTok session without that cookie, and these videos download normally. The login you already saved keeps working.

## 0.3.15

- **X videos download normally again (browser extension 1.4.1).** X changed how its pages are built and the button could no longer find the post of the video: on the timeline it sent `x.com/home` (and the app opened the "pick videos" window, minimized), and in a conversation it sent the main post even for a video in a reply. Now it finds the post of the video it is on, never sends the timeline, and X videos download normally again, on the timeline, in conversations and in replies. Installed extensions update by themselves.
- **Chrome and Edge.** The app now also tells Chrome, Edge and Chromium where `mec-link.exe` is, so the same extension works there (for now, load it in developer mode; the Edge Add-ons page is coming). It also recognizes the extension installed from the Edge store by itself.
- **Updating in two steps.** Clicking Update starts the download right away, with a progress bar in the top button, in the corner notice and in Settings. When it finishes, the button turns green: **Restart and install** closes the app, installs and opens the new version. If something is converting or downloading, it asks first.
- **Fixed:** the Firefox icon in News, Settings and the Download tab card could show only a purple circle.

## 0.3.14

- **Installing the Firefox extension is clear now.** The **Install extension** button is in three places: the News window (the whole highlight card installs), the Download tab card and Settings › Firefox extension, now with the Firefox icon and a line explaining what happens. Clicking opens the signed extension in Firefox (even if your default browser is another one), and Firefox asks to add it.
- **Fixed: "Connected" without the extension.** The app now reads Firefox's own list of extensions to know if Mec Encoder's extension is installed and enabled. It shows **Installed ✓** only when it really is, and updates by itself when you come back to the app after installing or removing it.
- Without Firefox on the computer, the button becomes **Get Firefox** (official Mozilla page).

## 0.3.13

- **Firefox extension.** Download videos without leaving the browser. Copy the video link (on X: Share › Copy link) and click the Mec Encoder icon: a menu shows the link and the options **Quick download**, **Audio only**, **GIF** and **Choose quality…**. It also works by right-clicking a link, a video or the page. Install it from the Download tab (**Install extension**) or from Options.
- **Button on top of videos (optional).** In the extension menu › Advanced, turn on "Button on videos": a small round icon appears over any video on any site, with the same menu. Drag it to move it (the spot is saved per site), choose the default position (top or bottom; left, center or right) and list the sites where it shouldn't appear. Off by default; Firefox asks for permission to access all sites only when you turn it on.
- **Doesn't interrupt you.** Downloads sent from the browser go to the Download tab without bringing the window to the front. With the app closed, it opens minimized. The same link isn't downloaded twice.
- **How it connects.** The new `mec-link.exe` (in the `bin` folder) is the bridge between Firefox and the app (Firefox "native messaging"). The app sets it up by itself every time it opens. Nothing goes to the internet: the link goes from the browser to the app on your own computer.
- **News window**: shorter, only with the version you are using, and the main new feature highlighted. The full notes stay here on GitHub.
- Test versions now have "teste" in the name (for example `0.3.13-teste.1`) and are updated to the final version.

## 0.3.12

- **Tasks folder: queue without converting.** A new optional field `"start": false` in the job `.json` puts the files in the app's queue with the chosen preset and leaves them waiting for you to click Convert. Nothing renders on its own. The options (`outputFolder`, `keepTree`, `suffix`, `subfolder`, `trim`, `join`, `deleteSource`) are kept in each item, and the items survive closing and opening the app. The job `.json` goes to `queued\` and `<name>.status.json` stays with `state: "queued"`. A preset that doesn't exist sends the job to `failed\` with `error: "preset-not-found"`. Jobs without `"start"` work as before. Details in `jobs\README.txt`.
- **Jobs placed while the app is closed** are picked up as soon as it opens, after the window is ready.
- **Open files from the command line**: `mec-encoder.exe "file" "folder"` adds them to the queue with the default preset, without converting. With the app already open, the paths go to the open window and it comes to the front.

## 0.3.11

- **Support for new sites in Download.** When a site isn't recognized, Mec Encoder now looks for the video on the page itself. With one video it downloads right away; with several, the list opens so you can choose.
- **Link list**: the recent folder shortcuts have an X on hover to remove them from the history (the folder on disk isn't touched).

## 0.3.10

- **Link list: `{link}` and `{user}` fixed.** Reading a link didn't pass the video id, the @ and the date to the list, so `{link}` came out empty and the file was named after the link itself. On X, the @ and the post number now come from the link itself (`x.com/<user>/status/<number>`): `{user}_{link}` gives `@user_2121333733617701141`. Groups already saved are fixed when the list opens.
- **Rename with one click**, like in Completed: hover over the name and click. If the video is checked together with others, all checked videos are renamed at once.
- The selection bar keeps only "Select all" and "Copy links".
- The `{ }` button on an empty Model field now inserts only the tag you clicked.

## 0.3.9

- **Name model per group** in the Link list: each group has its own "Model" field (for example `{title}_{date}` for Memes and `{user}_{title}_{id}` for Motion). Empty uses the model from Options. The `{ }` button lists the tags, including `{group}`, and the X goes back to the model from Options.

## 0.3.8

- **Advanced link list** in Download:
  - **Groups** in tabs (for example Memes and Motion), each with its own folder, subfolder, prefix/suffix (`{group}` becomes the group name) and download options. Groups are kept until you click the X on the tab. "Download this group" or "Download all".
  - **Rename like in File Pilot**: select one or several videos (checkbox, click, Ctrl/Shift+click) and press F2 or double-click the name. Each name gets its own cursor, and typing, arrows, Ctrl+arrows (words), Shift (select), Home/End, delete, paste and Ctrl+Z apply to all of them at once.
  - Copy the link of one video or of all selected ones, a subfolder only for the selected ones, and X removes every selected video (Ctrl+Shift+Z brings them back).
  - **Duplicate warning**: the same video pasted twice (even as twitter.com and x.com, or with `?s=20`) is marked, with "Remove duplicates".
- **File name model** (Download → Options): `{user}_{title}_{id}` by default, with `{site}`, `{date}` and `{quality}`. It applies to every download, including Quick download. An empty tag disappears along with its separator.

## 0.3.7

- **Fix: "Delete original" works again.** Since 0.3.4 the new player kept the video open for the preview, and Windows doesn't move an open file to the Recycle Bin, so the original stayed in place without any warning. Now the preview lets go of the file before deleting, it tries again for a few seconds if another program is holding it, and if it still can't, a message says so (the new file is always saved).

## 0.3.6

- **Link list** in Download: paste several links at once and each video shows up with its name, thumbnail, site and length before downloading (a playlist or profile becomes one row per video; links with an error are left out). Choose a folder just for this list, for example Memes, without changing the usual download folder; folders you used before stay as shortcuts. The same options as "Download…": Video (max quality, 1080, 720 or 480, web ready), Audio, GIF or Thumbnail, plus subtitles and thumbnail. Each download in the list shows the folder it goes to.
- **Fix**: in Convert, the aspect ratio mode showed "Crop" instead of its usual name since 0.3.5.

## 0.3.5

- **Crop in the Cutter**, like Premiere's Crop: press **C** (or the Crop button) and drag the box to keep only part of the picture, for example just the video of a meme, without the black bars and the text. 8 handles, drag inside to move, drag outside to draw a new box; ratio Free, Original, 9:16, 16:9, 1:1 or 4:5; or type how many pixels to remove from each side. The video comes out at the crop size, in Export and in Convert, and the preview and play already show the result.
- **Export saves right in the Cutter**: it no longer goes through the Convert queue nor shows a preset. The video stays exactly like the original, only without the parts you cut (and cropped, if you cropped). Progress shows in the button itself (click to cancel), and when it finishes you can play it or show it in the folder.
- **"Go to Convert"** replaces the "Convert" button in the Cutter, so it doesn't look like it converts right away.
- **Download as GIF**: new GIF button next to Audio (and a GIF option in "Download…", with a part of the video if you want). It downloads only the picture and delivers a .gif with the settings of the GIF preset from Convert. The "GIF" on X, which is actually a video, now comes as a real GIF. Videos you already downloaded have a GIF button in their row.

## 0.3.4

- **New player, like a video editor**: clicking or dragging on the timeline, the arrow keys and play no longer open FFmpeg each time. A player engine keeps the video open, reads it on the graphics card (GPU) when it can, and keeps the frames around the playhead ready in memory, so nearby frames show instantly. Works in the Cutter and in Convert (both sides of Compare).
- **Play through the engine**: picture and sound together, already without the cut parts and with no stutter between cuts; speed keeps the pitch of the voice. **J** plays backward (again: 2×, 4×), **L** forward (2×, 4×), **K** pauses. If the engine fails on a file, the old player takes over.
- **Preview quality like Premiere**: menu next to the speed with Paused and Playing, each in Automatic, Full, 1/2, 1/4 or 1/8.
- **Frame memory** in Settings (1 to 8 GB of RAM) and an option to show the player timings on the video.
- **Exact frame on cuts**: Export and GIF parts now start on the exact frame even right before a keyframe (in some HEVC videos the cut could start 1–3 frames late). The preview also shows the right frame there.
- **Download**: finished downloads keep the link: **Copy link** or **Download again** (choose quality, video or audio only).

## 0.3.3

- **Video to GIF** in Convert: a new GIF preset (in the GIF folder) with width, fps, quality (High or Light), loop, aspect ratio and rotation. With cuts, only the cuts become a GIF; joined, they make a single GIF. HDR videos are converted to normal colors.
- **Export in the Cutter now only cuts**: the video keeps everything from the original (codec, resolution, fps, bitrate, bit depth, chroma, file format and audio), with no HDR conversion, scaling or rotation, cut on the exact frame. It is saved next to the original as Video_corte.mp4 (several separate cuts: _corte_01, _corte_02…). The video's preset doesn't change; in the queue it shows as "Cut only".
- **Convert** replaces Finish in the Cutter: it keeps the cuts and opens the Convert tab with the video selected, to choose the preset and render as you like.
- **Play in the Cutter** with screen recordings and other files the player can't jump into: it used to play from the start (as if the cut were at the beginning, and "Skipping cuts" seemed to do nothing). Now it switches to the live preview and starts on the right frame.

## 0.3.2

- **Three tabs at the top: Convert · Cut · Download** (Ctrl+1, Ctrl+2, Ctrl+3). Note: Download moved from Ctrl+2 to Ctrl+3.
- **Cut tab**: opens the Cutter on the selected video. With no video, drag one there or click **Open video…** and it goes straight into the Cutter.
- **Export in the Cutter**: finishes and starts rendering that video with the cuts right away. **Finish** still just keeps the cuts and goes back to the queue.
- **Cleaner Download tab**: only **Quick download** (Ctrl+V, best quality), **Audio** (Ctrl+Shift+V, just the sound), **Download…** and **Save to**. Ready for web, audio format and Accounts moved to **Options**.
- **Download…** opens with the link from Ctrl+C in a field at the top. Paste several links there, one per line, to pick which ones to download. **Ready for web** is also in this window, in sync with Options.
- **Downloading and Done tabs** in the list: finished downloads move to Done by themselves.
- In Done: **▶ on the thumbnail** plays the video, and the new **✂ Cut** button sends a downloaded video straight to the Cutter. Download, cut and export without leaving the app.

## 0.3.1

- **Accounts** in the Download tab: Instagram, YouTube, X, Facebook and TikTok. **Sign in** opens the site's own login page in a private window; as soon as you are in, the app saves the session and closes the window. The session stays only on this PC and is used by every download from that site. **Sign out** deletes it.
  - A download that needs a login shows **Sign in to Instagram** (or the site) right on the row; after you sign in, it starts again by itself.
- **Quality** in the tab options: Best, 1080p, 720p or 480p, used by the quick buttons and the several-links box. 1080p counts the shorter side, so a vertical 1080×1920 video is 1080p.
- **Choose quality…** (under the quick buttons): reads the link in Ctrl+C and shows each resolution with fps and estimated size, plus **Audio only** and **Thumbnail only**.
  - **Subtitles** (pick the language, including YouTube's automatic one) and the **thumbnail** can come together, saved next to the video with the same name (Video.pt.srt, Video.jpg).
  - **Only a section** (from 1:20 to 1:45): downloads just that piece, cut on the exact frame. The file name carries the section.
- **Playlists, channels and profiles**: the link opens a list to tick which videos to download, as video or audio and in the chosen quality. The quick buttons open this list too, instead of downloading hundreds of videos at once.

## 0.3.0

- **New Download tab** (Ctrl+2): copy a video link from YouTube, TikTok, X, Facebook, Reddit and hundreds of other sites, and click **Download video** or **Download audio**. It downloads right away in the best quality, without asking anything. Shortcuts in the tab: **Ctrl+V** (video) and **Ctrl+Shift+V** (audio). The link in Ctrl+C shows under the buttons.
  - **Several links at once**: paste one per line. Up to 3 downloads at the same time.
  - **Ready for web** (on by default): the video comes out as H.264 + AAC in .mp4, which opens in WhatsApp, Instagram and the browser. If the site already sent it that way, it only reorganizes the file; if not (VP9, AV1, HEVC, Opus), it converts on the graphics card in seconds. Turn it off to keep the file exactly as the site sent it.
  - **Audio saved as** WAV, M4A, MP3 or FLAC, chosen once.
  - **Save to**: Downloads\Mec Encoder by default, with the full path shown. Click it to open the folder.
  - Done downloads: **▶ plays in the Windows player** (or double-click the row), click the **name to rename** the file, send it to the converter queue or show it in the folder.
  - First time only, the app downloads yt-dlp and Deno (about 60 MB). yt-dlp updates itself once a day; if a site changes, it updates and tries again.
  - Not yet: Instagram and age-restricted videos need a login, which comes in a next version. Netflix, Spotify and other DRM-protected services can't be downloaded.
- **8 new languages**: Spanish, French, German, Italian, Russian, Japanese, Korean and Simplified Chinese. The first time, the app opens in the Windows language.
- **Studio is the default theme** for new installs (your current theme stays).
- **New versions show up by themselves**: the app checks when it opens, every 3 hours and when you come back to it, and shows a notice in the corner. Option in Settings › Updates.
- **Settings reorganized**: shortcuts have their own page (Edit button), GPU is under Performance, Playback comes before the folders.
- **Saved previews unused for 7 days are deleted** by themselves (option: 1, 7, 30 days or never).
- **Fix**: a single cut no longer stutters at the start in MPC, nor plays the audio out of sync in Films & TV and Windows Media Player. The audio is now rewritten in the same format as the original, starting together with the video.
- **Fix**: "Delete the original" now also works for cut videos (it goes to the Recycle Bin after all cuts are done and checked).
- **Fix**: the icon of the selected item in menus no longer disappears on the blue highlight.

## 0.2.11

- **Everything from the test versions 0.2.7 to 0.2.10** comes in this update: several cuts per video, the Cutter, timeline zoom, play with sound (plays the result, skipping the cuts), timecode ruler, magnet and configurable shortcuts. See them in What's new.
- **Skip cuts** has its own icon (a jump between two pieces) instead of scissors, turns blue when on and shows two texts: **Skipping cuts** (plays the result) and **Whole video** (plays the original). In the Cutter it is the same size as **New cut**.
- **Quieter play button**: a rounded square with a soft background, like the other controls, instead of the white circle. Simpler play and pause icons.
- **Even spacing** in the Cutter: In, ‹, ⏮, ▶, ⏭, › and Out are the same distance apart, away from the timecode.

## 0.2.10 (pre-release)

- **Test version**: not offered by the app's automatic update. Download it from this page.
- **Play shows the result**: with cuts marked, play starts at the playhead and skips what was cut. Put the playhead near the end of a cut and press play to see how it joins the next one. The time on top of the preview shows where you are in the final file. The **Skip cuts** button (or **Shift+Space**) switches between playing with the cuts and playing the original; while playing, it continues from the same point.
- **⏮ ⏭ go from cut to cut** (start and last frame of each cut; without cuts, the beginning and the end). Shortcuts **↑ ↓**. They replace the 5-second buttons (Shift+← → still jump 5 seconds).
- **Volume slider** next to the speaker (click the speaker to mute).
- The **▶ Cuts** button was removed: the normal play does that now.
- The **In** and **Out** buttons show only their icons again.
- **Fix**: removing a cut with × now updates the list right away (before, it only disappeared from the timeline).

## 0.2.9 (pre-release)

- **Test version**: not offered by the app's automatic update. Download it from this page.
- **Play button** in the converter and in the Cutter, with sound. **Space** plays and pauses; **J K L** like Premiere (L again: 2×, 4×; K pauses; J goes back 1 second). Pausing snaps the playhead to the frame and shows the exact image of the original.
  - Phone videos play right away. Files the player can't open (Sony FX30 10-bit 4:2:2, HDR, ProRes…) are converted while they play, on the graphics card (NVIDIA, AMD or Intel) or on the CPU, starting in about a second.
  - **Auto** quality starts at 720p and lowers itself if the PC can't keep up. If not even 360p keeps up, a light preview is prepared once and plays right away the next time.
- **Play one cut**: hover over the cut number (1, 2, 3…) in the Cutter list and click ▶. It plays from the first to the last frame of the cut and stops there, with the time played and the cut's duration on top of the preview.
- **▶ Cuts** (**Shift+Space**) plays only the cuts, one after the other, like the joined file.
- **Repeat**, **speed** (0.25× to 4×), **volume** and an **audio meter** next to the timecode.
- **Timecode ruler** above the timeline: the numbers follow the zoom (minutes, seconds, frames). Click or drag on it to move the playhead.
- **Magnet**: dragging the playhead near the start or the end of a cut snaps it to the first or last frame. Hold **Alt** to drag without the magnet.
- New shortcuts (all can be changed in Settings › Shortcuts): **Shift+I / Shift+O** go to the start or the last frame of the cut, **Home / End** go to the beginning or the end, **Ctrl+L** turns Repeat on and off.
- Settings › **Playback**: preview quality, space for saved previews and **Delete** previews.

## 0.2.8 (pre-release)

- **Test version**: not offered by the app's automatic update. Download it from this page.
- **Cutter**: cutting now has its own page, with a large preview and timeline and the list of cuts. Open it with the **Cut** button under the preview, the scissors on a queued video, right-click › Open the Cutter, or the **C** key. **Done** (Enter/Esc) goes back to the queue; **Cancel** undoes the changes.
  - **I** = start of the cut, **O** = end of the cut (the playhead frame is included), **S** = new cut at the playhead (inside a cut, it splits it).
  - The list shows each cut with start and end in timecode (you can type them), duration and ×. Clicking a cut takes the playhead to its start.
  - **[Separate | Joined]** above the list, and the names of the files that will be saved.
  - Click the edge of a cut to go to its first or last frame; drag to adjust frame by frame.
- **Playhead snaps to frames**, and the timecode counts frames like Premiere.
- **New zoom bar** under the timeline with the cuts in miniature: drag the middle to move, drag the ends to zoom.
- **Shortcuts** can be changed in Settings › Shortcuts.
- **Fixes**: dragging the zoomed preview stopped when the button was released (it kept following the mouse); the middle mouse button also moves the preview and the timeline.

## 0.2.7 (pre-release)

- **Test version**: not offered by the app's automatic update yet. Download it from this page if you want to try it.
- **Several cuts in the same video**: Ctrl+K (or the scissors button) starts a new cut at the playhead (inside a cut, it splits it in two); I and O move the start and end of the selected cut; drag the edges to adjust. Under the preview, the cuts menu chooses **one file per cut** (_01, _02...) or **join the cuts into one file**, and removes cuts. Joined cuts keep PCM audio from cameras like the FX30 and the camera timecode of the first cut.
- **Timeline zoom**: mouse wheel over the timeline zooms where the mouse is; Shift+wheel (or the small bar under it) moves sideways; = and - zoom on the playhead; \ shows everything. Up close each frame shows as a stripe, for frame-exact cuts.
- **Preview zoom**: mouse wheel over the video zooms in (sharper preview); drag to move; double-click to go back. In Compare, both sides move together.
- **The cut is yellow**: the marked part of the timeline is yellow, exactly what will be rendered. The blue area up to the playhead is gone.
- **Studio theme** (Settings › Appearance): graphite, quieter colors, technical numbers in a monospaced font. The other themes did not change.
- **Fixes**: image preview and thumbnail (JPG came out empty); a preset's color now changes right away, also while editing the preset.
- Command line: `--trim` can be repeated for several cuts, and `--join` joins them. Jobs folder: `"trim"` accepts a list of cuts and `"join": true`.

## 0.2.6

- **Watch folders** (Settings): pick a folder and a preset; new files that land there are converted by themselves. It waits for the copy to finish, looks only at the folder itself (not subfolders), and files that were already there are left alone. Files that arrive while the app is closed are converted when it opens. Each folder can be turned on/off.
- **Jobs folder (automation)**: with Mec Encoder open, drop a .json with the files and the preset into the jobs folder (Settings › Automation › Open) and it goes into the queue and renders by itself. Progress goes to `<name>.status.json` (state, progress, output and error of each file). Output folder, suffix, subfolder and trim can be set in the job. Format in jobs\README.txt.
- **Command line: mec.exe** (in the app's bin folder): `mec convert <files or folders> --preset RAW`, with `--out`, `--suffix`, `--trim`, `--parallel`, `--dry-run` and `--json` (one line per event). Also `mec presets`, `mec probe` and `mec engine`. Same presets and same engine as the app. Settings › Automation › Copy path.
- The render engine now lives in the core, shared by the app and mec.exe.

## 0.2.5

- **Update** no longer opens a black command window while installing. Only the small Windows installer progress bar shows, and the app opens again by itself. (This update itself may still show the window one last time.)

## 0.2.4

- **Save to**: each preset can save to the original's folder or to a **fixed folder** (e.g. D:\Renders). With **Keep folders**, files from a dragged folder go into the same subfolders inside it.
- **Name tags**: the **{ }** button next to Suffix inserts {date}, {time}, {res}, {fps}, {bits}, {n} (number in queue), {codec} and {preset}. The final file name shows next to "Output". Subfolder accepts tags too (e.g. {date} = one folder per day).
- **Clear error messages**: a failed video says what happened and what to do (disk full, file open in another program, drive disconnected, damaged file, graphics card busy…). **Try again** and **Copy error details** are on the video and in the right-click menu.
- **Queue is saved**: closing the app (or a crash) no longer loses the queue. What was rendering comes back ready, and the half-written file is deleted.
- **Trim**: mark **In** and **Out** on the timeline (I and O keys, or the buttons) and only that part is converted. Drag the edges to adjust; Duplicate lets you cut several parts of the same video. The camera timecode follows the start of the part. The original is never deleted when trimming.
- **When finished: Nothing · Sleep · Shut down**, next to the totals. You get 60 seconds to cancel, it only happens if the queue finished without errors, and it goes back to "Nothing" after use.
- **What's new** window after an update (also in the Mec Encoder menu).

## 0.2.3

- **Aspect ratio** (Video and Image): Source · 9:16 · 16:9 · 1:1 · 4:5 · 4:3 · 3:4 · 21:9, with **Fit: Crop** (fills the frame, cuts the edges from the center) or **Bars** (keeps the whole picture, adds black bars). Resolution shows the final size with the ratio applied, and the preview shows the result. Crop/bars run on the CPU (the GPU still decodes and encodes).
- Warning when an H.264 output would be larger than 4096 px on a side.
- Preset folders: same spacing between all folder rows, including "Presets".

## 0.2.2

- **Presets like HandBrake: everything in folders.** "Presets" is now the main folder (presets not in any folder), and every folder opens and closes on its own. Right-click a folder: New preset in this folder · Rename · Delete. Manage › Collapse all / Expand all. Deleting a folder never deletes presets.
- **Convert images**: PNG, JPG, WebP, BMP, TIFF, GIF and HEIC/AVIF (when FFmpeg can read the file) go into the same queue. New image presets (folder "Images"): **JPG 90**, **PNG** and **WebP 85**, with Format, Quality, Lossless (WebP), Resolution (Source · 50% · 25% · Custom) and Rotate. Transparent areas become white in JPG. Existing users get the image presets once.
- Small sizes show in KB in the estimated size.

## 0.2.1

- **Bitrate**: Auto now comes with its level right in the menu: Source · Auto · High · Auto · Balanced · Auto · Light · Manual, with an ⓘ explaining each one. The estimated size now follows the level.
- **Dropdowns**: clicking the same box again closes the menu.
- **Render again**: finished videos have a ↻ button (and right-click › Render again). The previous file is kept; the new one gets " (2)".
- **Duplicate** a video in the queue (right-click › Duplicate), e.g. to render the same file with different presets and compare times. While another copy is still in the queue, the original is never sent to the Recycle Bin.
- **Clear** is always visible: Remove finished · Remove all.

## 0.2.0

- **Convert audio**: audio files (MP3, WAV, M4A, AAC, FLAC, OGG, AIFF…) now go into the same queue. New audio presets: **WAV** (24-bit), **MP3 320**, **AAC 256 (.m4a)** and **FLAC**, with Quality, Bits, Sample rate and Channels (all with Source). Pick an audio preset for a video to **extract its audio**. Existing users get the audio presets once; your own presets are not changed.
- **HDR → Rec. 709 is now Automatic / Off**: Automatic converts only when the video is HDR, so one preset works for SDR and HDR footage.
- **Auto bitrate level**: High · Balanced · Light (Light makes much smaller backups).
- **Protected presets**: if the presets file can't be fully read, the app keeps a copy (presets.broken-….json) and tells you, instead of silently going back to defaults. One broken preset no longer affects the others.
- **New defaults for new users** (only on first run): RAW, Backup, Proxy, Meta Glass and the audio presets. All video defaults use H.265 4:2:0 with Source bit depth, so they run on the GPU on any RTX 20/30/40/50, and Delete original starts off. On an RTX 50, a "Like the camera" (4:2:2) preset is added too.
- The CPU warning now says exactly why (4:2:2 or 10-bit H.264) and what to change to use the GPU. The line under the preview always shows the chroma (4:2:0 or 4:2:2).

## 0.1.8

- **"Like the camera" (e.g. Sony FX30 XAVC S)**: Codec, Chroma, Bit depth, FPS and Format now have **Source**. With all of them on Source, an FX30 file comes out H.264 4:2:2 10-bit, upright, in .mp4.
- New **Chroma** option: Source · 4:2:0 · 4:2:2. H.264 can now be 10-bit.
- On RTX 20/30/40 cards, 4:2:2 and 10-bit H.264 are encoded on the CPU (x264/x265), because their NVENC can't encode them. The app shows an orange warning. RTX 50 encodes them on the GPU.
- New **Format** option (Output panel): Source · MP4 · MOV. Source keeps the file's extension (.MP4 stays .mp4, iPhone .MOV stays .mov).
- **Copied PCM audio in .mp4** is now written like Sony does ("twos"), bit-identical to the original.
- **Camera timecode** is kept (e.g. FX30 07:51:07:46), so clips sync in Premiere.
- **AAC audio**: new **Quality** (Source · 128–320 kb/s) and **Sample rate** (Source · 44.1 · 48 kHz). Source uses the original audio's kb/s and rate. **Copy** is still the exact copy.

## 0.1.7

- **FPS** now always has **Source**. With CFR it locks to the file's own frame rate (iPhone recorded at 60 → 60 constant; FX30 → 59.94). Picking a number while on VFR switches to CFR. The value that will come out shows under "FPS".
- **Bit depth** has **Source**: 8-bit stays 8-bit, 10-bit stays 10-bit (shown under "Bit depth").
- **HDR → Rec. 709**: the description moved to an ⓘ icon (hover to read). The "same bitrate as the source" note is gone.

## 0.1.6

- **NVIDIA RTX 50 (Blackwell) reads 4:2:2 on the GPU**: Sony FX30/FX3 and other H.264/HEVC 4:2:2 files are decoded on the GPU and converted to 4:2:0 there. RTX 20/30/40 cards can't read 4:2:2, so those files keep rendering through the CPU (same result, just slower). If the GPU path fails on any file, the app falls back automatically.

## 0.1.5

- **Render times**: each video shows elapsed time and time left while rendering, and how long it took when done (e.g. ✓ Done · 1:02). Below the queue: elapsed and time left for the whole queue, then “Last render: 2:04 · 3 videos”. The finish notice also says how long the queue took.
- **Faster with Sony FX30 (H.264 4:2:2 10-bit) and other files the GPU can't read**: they go straight to the CPU, and every pixel format conversion now uses all CPU threads (before, FFmpeg's automatic conversion used a single thread). Conversion to 4:2:0 happens before rotating, so rotating costs less.
- Editing a preset no longer repeats its name and color in the panel (they're in the presets at the top). Rename now happens right on the preset (right-click › Rename). Modified / Discard / Save changes only appear when something changed.

## 0.1.4

- **Faster renders**: the GPU now decodes the video (NVDEC) and does the scaling and 10→8-bit conversion (scale_cuda). Only rotation and HDR → Rec. 709 still run on the CPU; proxies are scaled before rotating, so the CPU only rotates a small frame. If GPU decoding fails on a file, the app falls back automatically.
- **Videos at the same time** (Settings › Performance): render 1, 2 or 3 videos at once. Default: 2.
- The queue shows the **speed** while rendering (e.g. 55% · 2.4×).
- **Render log** (Settings › Performance › Open): command, mode (GPU/CPU), speed and errors of each render.
- **Select several videos**: Ctrl+click, Shift+click or Ctrl+A. Any change in the panel (including Delete original) applies to all selected videos. Right-click: render, preset or remove the selection; dragging a preset onto a selected video applies it to all of them.

## 0.1.3

- **Preview shows the Output by default.** New **Compare** button puts Original and Output side by side.
- The line under the preview now shows **how the video will come out** (size, codec, fps CFR/VFR, color, rotation, estimated size), not the original file info.
- **Video** reorganized: Resolution, Bitrate, Codec, Bit depth, FPS, **VFR | CFR**, Rotate, Max quality, HDR → Rec. 709.
- Options are now **dropdown menus**, so the panel is cleaner.
- “Constant frame rate” switch replaced by **VFR | CFR** under FPS. Descriptions of Max quality and frame rate removed.
- The play button was removed from the preview (frame-by-frame and the timeline stay).

## 0.1.2

- Mec Encoder menu: **Settings**, **Theme** (opens the theme choices), **Check for updates** and, at the bottom, the **version**, which opens the project page on GitHub.
- **Open presets folder** stays only in the Presets › Manage menu.

## 0.1.1

- **New layout**: Presets › Video › Audio › Advanced on the right. Frame rate and HDR → Rec. 709 are now inside Video.
- **Output** (suffix, subfolder, delete original) moved to the bottom left, next to Render queue.
- **Rotate**: 0°, 90° clockwise, 180°, 90° counterclockwise. Turns a horizontal video upright.
- **Resolution** shows the exact output size (e.g. 540 × 960) and has a **Custom** option (width × height; leave one empty to keep the proportion).
- **Presets don't save by themselves anymore**: edit, then click **Save changes** (or **Discard**).
- Presets have **colors only** (no icons). Change the color by clicking the dot or with right-click › Color.
- **Preset folders**: create, rename, collapse and delete folders; **drag presets** to reorder them or move them into a folder. Right-click › Move to folder.
- **Open presets folder** (Manage menu and app menu).
- **Settings and theme** moved to the menu under the **Mec Encoder** name (top left).
- **OLED is the default theme.**
- The default presets are now **RAW, RAW HDR, Proxy and Meta HDR**.
- The rotation notice over the preview and “New videos use” on the main screen were removed (the latter is in Settings).
- Portable updates download the same .zip from the release page.

## 0.1.0 — first test build · primeira build de teste

- Converts with **NVIDIA NVENC** (H.265 / H.264, 8 or 10-bit). Without an NVIDIA card it falls back to the CPU and tells you.
- **Drop videos or whole folders** (subfolders included) from File Explorer, or use **+**.
- **Queue where each video has its own preset**; reorder by dragging, drag a preset onto a video, render one video or the whole queue.
- **Preview with real frames**: Original / Output shows the rotation, scale and color the render will produce. Drag the timeline to check any frame. Real audio waveform.
- **iPhone rotation fixed**: rotation is applied explicitly, so files never come out sideways.
- **Constant frame rate** (e.g. 59.94), **1080p by the shorter side** (vertical stays vertical), 50% / 25% proxies.
- **HDR (HLG/PQ) → Rec. 709** with the same filter chain HandBrake uses.
- Audio: AAC stereo/mono with track mapping (two mics → left/right), or copy. A/V sync, metadata copy. Tracks FFmpeg can't read (iPhone spatial audio) are skipped.
- Suffix, subfolder and **delete original** (only after the new file is checked; it goes to the Recycle Bin).
- **Presets**: create, rename, duplicate, delete, import Shutter Encoder `.enc`, export/import `.json`.
- **Show in folder**, finish sound, Windows notification when the app is in the background.
- **Updates inside the app**: when a new version is published, an “Update” button appears at the top. Presets and settings are kept.
- English and Portuguese; light, dark and OLED themes.

Known limits: video playback with sound in the preview comes later (frames and timeline already work).

## Design steps · Etapas de design

### Step 1.2: v2 chosen · v2 escolhida
- **v2 is the official layout.**
- **OLED theme** (pure black), in Settings › Appearance next to System, Light and Dark.
- **Render a single video**: hover a video and click ▶, or right-click › Render this video. The sound plays when that video is done.
- **Render queue** plays the sound once, when the whole queue is done.
- **Reorder the queue** by dragging videos, with spring animation.
- **Drag a preset onto a video** to change its preset, or onto the “use for all” area that appears at the top of the queue.
- **Use one preset for all videos**: layers button in the queue header, or right-click a preset.
- **Show in folder** (hover button or right-click). Finished videos open the converted file.
- Right-click menu on videos: render, show in folder, move to top, remove.
- **Collapsible Presets panel**; Video, Audio and the other sections also fold.
- **Smooth scrolling** with an elastic bounce at the ends.
- **Works with an empty queue**: you can edit presets with no videos; videos that still use an unchanged preset follow the edits.
- **Finish sound** with an on/off switch in Settings.
- Shortcuts: Space plays the preview, Delete removes the selected video, Esc closes menus.

- New **v2 layout**, more minimal: one surface with thin dividers, collapsible settings sections with a one-line summary, compact queue and presets. (v1 is still available while we choose.)
- Window controls moved to the **Windows position** (top right), with a modern look.
- **English is now the main language**, with Portuguese in Settings.
- **Drop folders**: every video inside, subfolders included, is added to the queue. The folder path shows next to each video.
- **Default preset for new videos**, chosen in the drop area or in Settings.
- **8-bit / 10-bit** option.
- **Advanced** section: **A/V sync** and **copy metadata**.
- **Settings**: language, appearance (system, light, dark), default preset, clear queue when finished, notify when finished.
- Frame rate option renamed to **Constant frame rate**.
- HDR → Rec. 709 now documented to use the exact HandBrake filter chain.

- Three-column layout: **Queue**, **Preview** and **Presets/Settings**; dark and light themes.
- Each queued video shows the **preset it will use**; `*` marks a change from the preset.
- **Automatic warning** when a video is HDR and the preset doesn't convert it.
- **Original / Output** preview with resolution, codec, fps and color, plus a rotation notice.
- **Save to preset** and **Apply to all**.
