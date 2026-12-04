# ⏰🐔 SNOOZE-BUDDY 9000™

> **An aggressively helpful, deeply untrustworthy bedside alarm clock built for Dumbathon.**

**Team:** `SPARK X` · **Team Number:** `DE11`

---

## 🎯 Dumbathon 3-Wheel Combination

| Wheel | Prompt |
| :--- | :--- |
| **Element** *(What we built)* | ⏰ **Alarm snooze button** |
| **Input** *(How you operate it)* | ⬆️ **Arrow keys only** *(up / down changes the value)* + runaway mouse `+` trap |
| **Annoyance Style** *(How it's bad)* | 🤖 **Too helpful** *(helps, then breaks things)* |

---

## ✨ Features (Why It's Gloriously Annoying)

- **⏳ Fake "Too Helpful" Loading Screen**
  - Boots up with satirical status messages (*"Bolting getaway tyres onto `+` button…"*, *"Warming up rooster vocal cords…"*), **stalls at `99%`**, **drops backwards to `94%`** (*"Oops! Dropped a screw while helping!"*), and finishes at **`104%`** (*"4% extra loading for FREE!"*) — plus a cheeky **`⚡ Skip Loading (PRO · ₹999)`** button that refuses to skip.
- **🏎️ Runaway `+` Button Car Transformation (`> 3 mins`)**
  - Clicking `+` works up to **3 minutes**. Try hovering or clicking `+` past 3 minutes and it **transforms into a mini getaway car** — complete with spinning rubber tyres, alloy rims, racing spoiler, glowing headlights, `NO-4M` license plate, tyre skid marks, billowing exhaust smoke, and an engine `VROOOM!` peel-out — while knocking the clock bezel crooked.
  - Meanwhile, pressing the **`↑` Arrow Key** bypasses the 3-minute limit and keeps increasing snooze without dodging (even while snoozed or after the timer is up).
- **⏰ Deceptive 10-Minute Snooze Betrayal (`Zzz` / `→`)**
  - Pressing **`Zzz`** (or **`→`**) snoozes for **1 real minute only**, celebrates a *"Free Helpful Upgrade"* showing **`10 MINS SNOOZED!` (`10:00`)** in a cozy starry twilight sky… and then violently blasts the alarm after **1 minute** while the display still reads `09:00 LEFT?!`.
- **🐔 Offline Synthesized Chicken & Rooster Alarm**
  - Built 100% with the **Web Audio API** (zero external audio files) — alternates between a warbly **`COCK-A-DOODLE-DOOOO!!`** rooster crow and frantic **`BAWK! BAWK! BAWK-BAWK-BAWK!!`** clucking, synced to a live 5-bar OLED equalizer and floating comic callouts.
- **🔧 Sunny — Overly Helpful Sleep Coach (*Helps, Then Breaks Things*)**
  - Trying to dismiss the alarm (**`I'M AWAKE` / `←`**) triggers a 3-step "helpful" disaster:
    1. Tries to lower the volume → **breaks it into 150% overdrive**.
    2. Tries to polish the screen → **flips the OLED display upside-down (`180°`)**.
    3. Fixes everything and silences the alarm → **installs a 12-second backup alarm** (and forgets to add an off switch).
- **🌅 Dynamic Sky & 3D Hardware Alarm UI**
  - Physical twin vibrating alarm bells with hammering striker, recessed OLED screen with bouncing audio equalizer, and an animated sky backdrop (warm sunrise with rotating sunbeams & drifting clouds while ringing → starry twilight with crescent moon & floating `Zzz` while snoozed).
- **👑 SNOOZE-BUDDY PRO™ — Only ₹999 (Parody Premium Spam)**
  - The moment you reach **`AWAKE`**, your screen is ambushed with floating **₹999 PRO** popups promising to make the alarm work *normally* (stationary `+` button, honest 10-min snooze, non-chicken audio).
  - Closing a spam popup (`✕`) "helpfully" spawns **2 more** so you don't miss the deal.
  - Clicking **Pay ₹999** (100% parody — no real payment) makes Sunny **refund your ₹999** for "financial wellness"… while accidentally putting the chicken alarm into overdrive.

---

## 🎮 Controls

| Input | Action |
| :--- | :--- |
| **`↑` Arrow** *(or click `+` up to 3m)* | Increase snooze (`+1m`). Arrow `↑` keeps increasing past 3m; mouse past 3m triggers **Car Escape Mode 🏎️** |
| **`↓` Arrow** *(or click `−`)* | Decrease snooze (`-1m`). Dropping below 3m returns the car back to its dock |
| **`→` Arrow** *(or click `Zzz`)* | Snooze for **1 min** while displaying **`10 MINS SNOOZED!`** |
| **`←` Arrow** *(or click `☀️ I'M AWAKE`)* | 3-step "Too Helpful" dismiss flow → triggers **₹999 Pro Spam Ambush** & 12s backup alarm |

### Judge Presentation Tools (Top Bar)
- **`1m = 60s (Real)` / `1m = 6s (Fast Demo)`** — Defaults to authentic 60-second real time; toggle to 6 seconds for quick live demos.
- **`🐔 Sound: ON/OFF`** — Mute or unmute the Web Audio chicken synthesizer.
- **`Ring Now`** — Instantly resets to a fresh ringing state.
- **`👑 Go Pro · ₹999`** — Opens the parody normal-mode upgrade modal anytime.

---

## 🚀 Run Locally

Zero dependencies, zero build step — pure HTML, CSS, and vanilla JavaScript.

### Option 1: Open directly
Open `index.html` in any modern browser.

### Option 2: Local HTTP server
```bash
git clone <your-repo-url>
cd DATANUTS
python3 -m http.server 8080
```
Then visit **`http://localhost:8080`**.

---

## 📁 Project Structure

```text
.
├── index.html   # Hardware alarm clock UI, Sunny companion, car kit & Pro modal
├── styles.css   # Sunrise/twilight sky states, 3D clock hardware, car & spam animations
├── app.js       # Arrow-key & mouse logic, deceptive timer, Web Audio rooster synth & spam
└── README.md    # You are here
```

---
