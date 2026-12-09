# Add Support — Room 14

A calm, visual support app for students who need extra structure (autism / ADHD).
The **teacher hub** runs on your computer. The **student app** runs on their iPad and connects by scanning a QR code.
It uses the same connection setup as the Buzzer app (PeerJS), so it works on GitHub Pages with no server.

## Files
| File | What it is |
|---|---|
| `index.html` | Teacher hub (open this on your computer) |
| `student.html` | Student app (opened on the iPad from the QR code) |
| `shared.js` | Shared code: pictures, default timetable, timers, connection settings |
| `brain.js` | The Teacher Brain notes (neurodiversity research, strategies, NZ links) and its graph view |
| `prizes.js` | The 200 prize characters, the capsule machine and the collector book |
| `linux-setup.sh` | Optional: sets up a Linux classroom computer as a student screen |
| `images/` | Optional pictures (see below). Any missing picture shows an emoji instead. |

## Setting it up
1. Upload the whole `addsupport` folder to GitHub (e.g. in your `aurabotsubjects` account) and turn on GitHub Pages.
2. Open the hub from the GitHub Pages address, e.g. `https://aurabotsubjects.github.io/addsupport/`.
   (Opening it as a file on your Mac won't work for the iPad.)
3. Click **+ Add student**, then **Connect iPad**, and scan the QR code with the iPad camera.
4. On the iPad: Share → **Add to Home Screen**. From then on it opens like an app called "My Day" and reconnects by itself whenever the hub is open.

Keep the hub open in **one** tab during the day. If the hub is closed, the iPad keeps showing the timetable, clock and timers. Messages and feelings it sends wait and go through when the hub is open again.

## What's on the student's iPad
- **Home**: the current lesson with a big visual timer, what's next, countdown timers to morning tea, lunch and home time, a First/Then board, their behaviour colour, and three big buttons (I need help / I need a break / I'm finished).
- **Big clock**: tap the time at the top for a full-screen clock and date.
- **My day / Week**: a large picture timetable. Tap any lesson to open a full-screen visual timer.
- **To-do**: a tick list that you set up. Ticks show up live on the hub.
- **Steps**: step-by-step guides for routines (one big step at a time).
- **Feelings**: pick a feeling and how big it is, then send it to you. Includes calm tools: breathing, ask for a break, and a "too noisy" button.
- **Messages**: chat with quick-reply buttons.
- **Passwords**: appear only when you open them from the hub, then hide again by themselves.

## What's on the teacher hub
- **Today (live)**: whether the iPad is connected, behaviour buttons (Green / Orange / Red plus a note, all time-stamped), heads-up alerts ("A change is coming in 5 minutes"), timers you can send, the First/Then board, a note for today, a live feelings feed, and an activity log of what they open and do.
- **Schedule**: an editor for each day of the week, plus the break times that drive the countdowns. You can copy a day to the whole week, or copy the week to another student.
- **Behaviour & letter**: a coloured timeline of the day split into Morning / Middle / Afternoon. You can add or remove records and write a comment, then **print the end-of-day letter** (A4, in colour, with a parent signature line).
  - The behaviour colour is also recorded automatically at morning tea, lunch and home time.
- **To-do, Step guides, Passwords, Settings**: Settings has backup/restore. **Back up now and then.** All data lives in that browser on that computer.
- **🧠 Teacher Brain**: an Obsidian-style linked knowledge base with 40 notes. It works even before you add a student (button on the welcome screen).
  - **Conditions covered:** autism, ADHD, dyslexia, dyscalculia, DCD/dyspraxia, DLD, sensory processing, anxiety, Tourette syndrome, FASD and twice-exceptional learners.
  - **Strategies:** each one has an evidence rating (strong / good / mixed / not supported) and a "myths & cautions" section.
  - **NZ support:** SENCO/LSC, RTLB, Ministry learning support, TKI guides and NZ organisations.
  - **How it works:** click dots on the graph or the purple [[links]] to move between notes. Each note shows what links to it and lists its sources. You can add **My notes** on any page; they're saved on this computer.
  - **To add or edit notes:** change `brain.js`. Each note is one block, and links are written `[[note-id]]`.

---

## Using a computer instead of an iPad (Linux, Windows, Mac, Chromebook)

The student screen is just a web page, so any computer with Chrome, Chromium, Edge or Firefox can use it. It saves the student's link, so it reconnects by itself after the first time.

- **Quickest way:** on the hub, click **Connect iPad** for the student. Under the QR code is the student link and a **join code** (like `ab12cd34-xy98zw7`). On the computer, open the link, or open `student.html` and type the join code.
- **Linux classroom computer (recommended):** copy `linux-setup.sh` to the computer, open a Terminal and run:
  `bash linux-setup.sh "PASTE-THE-STUDENT-LINK"`
  The script:
  - adds an **Add Support** icon to the app menu and Desktop;
  - opens it in its own window, or full-screen kiosk if you choose that;
  - can open it automatically at login;
  - can stop the screen going blank.

  It installs nothing system-wide and needs no password. Chromium works best (`sudo apt install chromium`).
- **Switching students:** open the other student's link on that computer. The new link replaces the old one.
- Prizes, notes and everything else are still saved on the teacher hub, so a student can use the iPad one day and the computer the next and see the same things.

## Student screen as a desktop app (Linux)

`linux-app-install.sh` puts an **Add Support** icon on the Linux Desktop and in the app menu. Double-click it and the student screen opens as its own window.

1. Make sure Chrome or Chromium is installed (`sudo apt install chromium`).
2. Run `bash linux-app-install.sh "STUDENT-LINK"` (or send it with Linux Access and press ▶ Run, pasting the link in the box). Answer the questions: full screen or window, open at login, no screen blanking.
3. After the first launch the app remembers the student. Right-click the icon and choose **Change student** to join a different one.

## Prize capsules 🎁

- **Earning one:** if a student stays on **Green all day**, a glittery **Prize time!** button appears on their iPad Home screen near the end of the day (20 minutes before home time by default; change this in Settings).
- **The machine:** they turn the handle (drag it around, or just tap it). A capsule drops out, they tap it, it pops open and shows a random prize. Rarer prizes come up less often, and the machine prefers prizes they don't have yet.
- **Rarity:** there are 200 prizes in 10 groups. In each group, 11 are Common, 5 Rare, 3 Epic and 1 Legendary.
- **Collector book:** the 📖 **Collection** button on the iPad shows 20 prizes per page. Students can sort them, move them around, show the ones still missing as silhouettes, and tap a prize to see it close up with the date they won it. They can also write what made that day great.
- **Saved on the teacher's computer:** prizes, the book order and notes are stored in the hub, so any iPad that joins as that student loads the same collection. If the iPad is offline when a capsule opens, it sends the prize when it reconnects.
- **On the hub (Today tab → 🎁 Prize capsule):** see the status, give a bonus capsule, open the student's book, or use the **🧪 Test prize machine** and **🧪 Test collector book** buttons. Test prizes are kept separately and never go into a student's book. **👀 See all 200 prizes** shows the whole set.
- The end-of-day letter mentions the prize when one was earned that day. You can turn rewards off per student in Settings.

## Pictures — ChatGPT prompts

Make every picture with the same style line so they all match. Save each one as a **PNG with a transparent background**, square (1024×1024 is fine), using the **exact file name** listed below, in the folder shown. Each picture replaces its emoji as soon as it's uploaded.

### Style line (paste at the start of every prompt)
> Flat vector icon, single centred object, soft rounded shapes, gentle muted colour palette (sage green, slate blue, warm sand, soft teal, lavender, muted coral), subtle shading, thick clean outline in dark slate, no text, no letters, plain transparent background, modern and calm, suitable for a 10-year-old but not babyish or cartoon-cute, consistent icon set style.

**Tip:** ask for 4 at a time: *"Using that style, make these 4 icons as separate images: …"*. Then ask: *"Keep exactly the same style for the next set."*

### `images/subjects/` — timetable pictures
| File | Prompt (after the style line) |
|---|---|
| devotions.png | an open Bible with a soft glowing bookmark ribbon |
| bible.png | a closed Bible with a simple cross on the cover |
| chapel.png | a small simple chapel building with a cross on the roof |
| maths.png | a calculator with a ruler and a pencil |
| reading.png | an open storybook with a few pages turning |
| writing.png | a pencil writing a line on a notebook page |
| spelling.png | three letter tiles in a row (blank tiles, no letters) beside a pencil |
| topic.png | a globe on a stand with a small magnifying glass |
| science.png | a conical flask with bubbles and a leaf |
| tereo.png | a speech bubble decorated with a simple koru spiral pattern |
| pe.png | a soccer ball and a whistle |
| sport.png | running shoes with motion lines |
| art.png | a paint palette with a brush |
| music.png | a ukulele with two music notes |
| library.png | a neat stack of three books |
| computers.png | an iPad tablet showing a simple app grid |
| assembly.png | a microphone on a stand in front of rows of seats |
| quiet.png | over-ear headphones with soft calm waves |
| groupwork.png | three simple figures sitting around a table |
| morningtea.png | a lunchbox with an apple and a drink bottle |
| lunch.png | a sandwich, an apple and a drink bottle on a tray |
| break.png | a park bench under a tree |
| hometime.png | a school bag next to a house with a path |
| trip.png | a school bus |
| other.png | a simple star badge |

### `images/moods/` — feelings
For feelings, use this extra line: *"a friendly round face icon (simple, not emoji-yellow — use a soft warm skin-neutral peach tone), clear readable expression, same icon style"*.
| File | Expression |
|---|---|
| happy.png | a relaxed genuine smile |
| calm.png | eyes gently closed, soft content smile, small leaf nearby |
| excited.png | big open smile, raised eyebrows, small sparkles |
| proud.png | confident smile, chin slightly up, small star nearby |
| tired.png | droopy half-closed eyes, small yawn |
| confused.png | one raised eyebrow, small question-mark-shaped swirl (no text) |
| worried.png | eyebrows tilted up in the middle, small frown |
| sad.png | downturned mouth, a single small tear |
| frustrated.png | tight lips, eyebrows pulled down, small scribble cloud above the head |
| angry.png | eyebrows down, frowning, face slightly red-tinted (not scary) |
| overwhelmed.png | wide eyes, tangled scribble lines swirling around the head |
| noisy.png | hands covering ears, eyes squeezed shut, sound waves around |

### `images/behaviour/` — behaviour chart
These sit inside a coloured circle, so draw them in **white only** (single-colour white icon, transparent background).
| File | Prompt |
|---|---|
| green.png | white thumbs-up icon, simple and bold |
| orange.png | white bell icon (a gentle reminder), simple and bold |
| red.png | white open hand "stop and reset" icon, calm not angry, simple and bold |

### App icon (optional)
> Style line + "an app icon: a calm teal rounded square containing a simple white compass rose combined with a small checkmark, minimal, flat." Save as `images/icon.png`.

Step-guide pictures use emojis typed straight into the hub (e.g. `🎒 Hang up your bag`), so you don't need to make images for those.
