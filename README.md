<a name="readme-top"></a>

<div align="center">

# 🌸 SakuraKeys

### An anime-inspired typing experience built to make improving your typing speed fun.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-SakuraKeys-ff69b4?style=for-the-badge)](#)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)](#)
[![License](https://img.shields.io/badge/License-MIT-pink?style=for-the-badge)](#)

**Type. Improve. Master your speed. 🌸**

</div>

---

## 📖 About

**SakuraKeys** is an anime-themed typing and WPM tracking website designed to turn ordinary typing practice into a more engaging experience.

The project combines a **stylized anime-inspired interface**, an interactive **3D keyboard**, real-time typing statistics, and satisfying keyboard interactions to create a typing experience that feels more like a game than a traditional typing test.

Whether you're practicing for competitive typing, improving your everyday typing speed, or simply want a beautiful place to type, SakuraKeys is built around making every keystroke feel rewarding.

---

## ✨ Features

| Area                       | What you get                                                      |
| -------------------------- | ----------------------------------------------------------------- |
| ⌨️ **Typing Test**         | Real-time typing practice with dynamically tracked performance    |
| ⚡ **WPM Tracking**         | Live Words Per Minute calculation while typing                    |
| 🎯 **Accuracy Tracking**   | Monitor correct and incorrect keystrokes                          |
| 📊 **Typing Statistics**   | Review speed, accuracy, errors and overall performance            |
| 🎹 **3D Keyboard**         | Interactive visual keyboard that responds to your keystrokes      |
| 🔊 **Keyboard Sounds**     | Audio feedback designed to make typing feel more satisfying       |
| 🌸 **Anime UI**            | Sakura/anime-inspired visual design throughout the experience     |
| 🎨 **Themes**              | Nine anime-inspired worlds, each with its own scene, hero and keycap set |
| 🎉 **Kind Results**         | A cheer, confetti and your personal best after every test         |
| 📈 **Progress Tracking**   | Track your typing performance and improvement over time           |
| 📱 **Responsive Design**   | Designed to work across different screen sizes                    |
| 🎮 **Gamified Experience** | A more engaging alternative to conventional typing-test websites  |

---

## 🎹 The 3D Keyboard

One of the main visual elements of SakuraKeys is its **interactive 3D keyboard**.

Instead of displaying a traditional flat keyboard, SakuraKeys uses a more immersive keyboard interface where keys visually react as the user types.

The keyboard is a real WebGL scene built with [Three.js](https://threejs.org):

* Keys travel down while you hold them, with a light ripple and flying petals
* The next key to press glows, including Shift when you need it
* Drag to rotate it, double-click to reset the view
* It only renders while something moves, and falls back to a flat CSS keyboard without WebGL

### Themes

Eight worlds are 3D renders with a hero who moves in the wind, plus the original sakura video. Every hero is an original SakuraKeys character.

| Theme | World | Who you'll meet |
| --- | --- | --- |
| 夜桜 Sakura Night | The original sakura video | |
| 月下の刃 Moonlit Blade | A misty pine forest under a full moon and wisteria | **Akari**, who guards the night road, and Yuki the fox |
| 彗星の空 Comet Twilight | A comet over a mountain lake | **Hoshi**, who has waited all year for tonight |
| 電脳浪人 Neon Ronin | Rooftops in a rainy neon city | **Kage**, and Bit, a stray robot cat |
| 大海原 Grand Voyage | A tall ship at sunset | **Captain Mio**, already looking for the next island |
| 凧の町 Kite Town | Red roofs and an old aqueduct at golden hour | **Wren**, who delivers letters by wing |
| 静寂の彼方 Quiet Horizon | A black hole above still water | **Io**, who keeps small planets in orbit |
| 天空の峡谷 Sky Canyon | Stone towers under huge clouds | **Ren**, who trains with the wind |
| 灯りの潮 Lantern Tide | Lantern boats at dusk | **Umi**, and Pon, a lamp spirit who follows her around |

To add one:

1. `lib/themes.ts`: name, keyboard colors and the cheers on the results screen
2. `app/globals.css`: page colors
3. `public/worlds/`: the picture, as `<id>-1280.webp`, `-1920.webp`, `-2560.webp` and `<id>-thumb.webp`
4. `lib/worlds/`: the hero and everything that moves
5. `lib/keyboard-3d/artwork.ts`: the emblem and spacebar art

The keyboard makes it easier to:

* Visually follow your keystrokes
* Understand keyboard positioning
* Create a more immersive typing experience
* Make the interface feel more game-like

---

## 💮 The Anime We Love

SakuraKeys exists because of the people who write, draw and animate anime. Each world borrows a feeling from a series we love, then tells its own small story. If a theme makes you smile, go and enjoy the real thing.

### 🌸 Sakura Night: *Naruto*

Masashi Kishimoto's manga ran in *Weekly Shōnen Jump* from 1999 to 2014, with the anime made by Studio Pierrot. Naruto Uzumaki starts out as the loudest, loneliest kid in his village and simply refuses to give up on himself or on anyone else. It is a good story to remember on a day when your WPM will not move.

### 🌙 Moonlit Blade: *Demon Slayer: Kimetsu no Yaiba*

Koyoharu Gotouge's manga ran from 2016 to 2020, and studio ufotable's anime made its flowing sword techniques famous around the world. At its heart is Tanjiro Kamado, who is kind even to those he has to fight, and his sister Nezuko, who protects people in spite of everything.

### ☄️ Comet Twilight: *Your Name.*

Written and directed by Makoto Shinkai at CoMix Wave Films and released in 2016, with music by RADWIMPS. Taki and Mitsuha live far apart and keep waking up in each other's lives. Few films make an evening sky feel so much like missing someone.

### 🌃 Neon Ronin: *Cyberpunk: Edgerunners*

Studio Trigger's 2022 series, directed by Hiroyuki Imaishi and set in the world of CD Projekt Red's *Cyberpunk 2077*. David Martinez and Lucy chase a dream in a city that keeps charging them for it. Fast, loud, and surprisingly tender.

### 🏴‍☠️ Grand Voyage: *One Piece*

Eiichiro Oda has been drawing this adventure since 1997, and Toei Animation has been bringing it to television since 1999. Monkey D. Luffy and the Straw Hats sail for treasure, but what keeps people reading is the way the crew shows up for each other.

### 🪁 Kite Town: *Attack on Titan*

Hajime Isayama's manga ran from 2009 to 2021, animated first by Wit Studio and later by MAPPA. Eren, Mikasa and Armin grow up wondering what lies beyond their walls. Kite Town keeps the red roofs and the longing for open sky, and gives them a peaceful afternoon.

### 🌌 Quiet Horizon: *Jujutsu Kaisen*

Gege Akutami's manga ran from 2018 to 2024, with the anime made by MAPPA. Yuji Itadori, Megumi Fushiguro and Nobara Kugisaki learn sorcery under Satoru Gojo in a series with some of the most inventive fights in modern anime.

### ⛰️ Sky Canyon: *Dragon Ball*

Akira Toriyama's manga ran from 1984 to 1995, with the anime made by Toei Animation, and generations of artists learned from his clear, joyful drawing. Goku's gift is that he is always happy to meet someone stronger. Toriyama died in March 2024, and his work still makes people want to do one more round of training.

### 🏮 Lantern Tide: *Spirited Away*

Hayao Miyazaki's 2001 film from Studio Ghibli, with music by Joe Hisaishi, won the Academy Award for Best Animated Feature. Chihiro walks into a world of spirits as a frightened child and finds out, one task at a time, how brave she already was.

> SakuraKeys is a fan-made project. It is not affiliated with or endorsed by the creators, studios or publishers named here, and all of those titles and characters belong to their owners. The heroes and rendered worlds in this app are original. Please support the official releases.

---

## ⚡ WPM & Accuracy

SakuraKeys focuses on the two most important metrics for typing improvement:

### WPM

**Words Per Minute** measures how quickly you type.

The application calculates your typing speed while you complete the test so you can immediately see how you're performing.

### Accuracy

Speed isn't everything.

SakuraKeys also tracks your accuracy so you can work toward typing **faster without sacrificing correctness**.

---

## 🔊 Typing Experience

SakuraKeys is designed around the feeling of typing itself.

Key interactions can provide visual and audio feedback, making each keystroke feel more responsive.

The goal is simple:

> **Make typing practice feel satisfying enough that you actually want to keep practicing.**

---

## 🛠 Tech Stack

SakuraKeys is built as a modern web application using technologies suited for an interactive and responsive user experience.

### Frontend

* **HTML5** — Application structure
* **CSS3** — Styling, layouts and visual effects
* **JavaScript** — Typing logic and application interactions

### UI & Experience

* Interactive keyboard animations
* CSS-based visual effects
* Responsive layouts
* Anime-inspired visual design
* Audio feedback
* 3D-style keyboard interactions

> Update this section with your exact framework/library names if your current SakuraKeys implementation uses React, Next.js, Tailwind, Three.js, etc.

---

## 🧰 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Git](https://git-scm.com/)
* A modern web browser
* Your preferred code editor

### Clone the repository

```bash
git clone https://github.com/<your-username>/sakurakeys.git

cd sakurakeys
```

### Run the project

If SakuraKeys is a static frontend project, you can open the project directly in your browser or use a local development server.

For example:

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

> Replace the commands above with your project's actual commands if your repository uses a different setup.

---

## 📂 Project Structure

A typical SakuraKeys structure can look like:

```text
sakurakeys/
│
├── public/
│   ├── images/
│   ├── sounds/
│   └── fonts/
│
├── src/
│   ├── components/
│   ├── styles/
│   ├── utils/
│   └── ...
│
├── package.json
├── README.md
└── ...
```

---

## 🚀 Future Improvements

SakuraKeys is designed to grow beyond a basic typing test.

Potential improvements include:

* 🏆 Global leaderboards
* 👤 User profiles
* 📈 Advanced typing analytics
* 🔥 Daily typing challenges
* 🏅 Achievements and badges
* 🎮 More typing game modes
* 🌸 Additional anime themes
* 🎹 More keyboard styles
* 🔊 Additional keyboard sound packs
* ☁️ Cloud-based progress synchronization
* 📊 Detailed historical performance charts

---

## 🔧 Contributing

Contributions are welcome!

If you have an idea that could make SakuraKeys better:

1. Fork the repository
2. Create a new branch

```bash
git checkout -b improve-feature
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "Improve typing experience"
```

5. Push your branch

```bash
git push origin improve-feature
```

6. Open a Pull Request

---

## 🐛 Issues & Feature Requests

Found a bug or have an idea?

Feel free to open an issue and describe:

* What happened
* How to reproduce it
* What you expected to happen
* Screenshots or recordings, if relevant

Feature suggestions are also welcome.

---

## 🚀 Deployment

SakuraKeys can be deployed using any platform that supports modern web applications.

### Recommended

| Platform            | Use                         |
| ------------------- | --------------------------- |
| ▲ **Vercel**        | Fast deployment and hosting |
| 🌐 **Netlify**      | Simple frontend deployment  |
| 🟣 **GitHub Pages** | Static website hosting      |

Before deploying, make sure the production build works correctly locally.

---

## 🌸 Why SakuraKeys?

Most typing websites focus purely on numbers.

**SakuraKeys focuses on the experience.**

Typing is something we do every day, so the goal of this project was to make practicing it more enjoyable through:

**Anime aesthetics + interactive UI + keyboard feedback + performance tracking**

The result is a typing environment that feels less like a test and more like a personal typing playground.

---

## ⭐ Give A Star

If you enjoy SakuraKeys or find the project useful, consider giving the repository a ⭐.

It helps the project get discovered and motivates further development.

---

## 👨‍💻 Author

**Aayush Kumar**

Built with ❤️, JavaScript, and way too many keystrokes.

---

<div align="center">

### 🌸 SakuraKeys

**Type faster. Type better. Enjoy every keystroke.**

[⬆ Back to Top](#readme-top)

</div>
