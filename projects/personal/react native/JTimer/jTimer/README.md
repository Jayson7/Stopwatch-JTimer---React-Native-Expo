---
# ⏱️ JTimer – Modern Stopwatch App

JTimer is a sleek and modern stopwatch app built with **React Native**, **Expo**, and **React Native Paper**.
It supports lap timing, animated transitions, and a polished dark UI theme.

![screenshot](./assets/screenshot.png)
*(Add your screenshot here)*
---

## 🚀 Features

- Start, stop, reset stopwatch
- Record unlimited laps
- Smooth animations using **Moti** and **Reanimated**
- Stylish UI powered by **React Native Paper**
- Custom splash screen
- Cross-platform (Android & iOS)

---

## 📦 Tech Stack

- [Expo](https://expo.dev/) (SDK 53)
- [React Native](https://reactnative.dev/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [Moti](https://moti.fyi/) + Reanimated 3
- [Lottie](https://airbnb.io/lottie/) for splash animation

---

## ⚙️ Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/your-username/jtimer.git
cd jtimer
npm install
```

Run the project in Expo:

```bash
npm start
```

---

## 📱 Building APK (Local Export)

To create an installable APK without publishing to the Play Store:

```bash
expo prebuild
cd android
./gradlew assembleRelease
```

The signed APK will be in:

```
android/app/build/outputs/apk/release/app-release.apk
```

You can then share it for installation.

---

## 🖼️ Screenshots

| Stopwatch                            | Lap Records                | Dark UI                      |
| ------------------------------------ | -------------------------- | ---------------------------- |
| ![Stopwatch](./assets/stopwatch.png) | ![Laps](./assets/laps.png) | ![DarkUI](./assets/dark.png) |

---

## 📄 License

This project is licensed under the **0BSD License**.

---

## ✨ Credits

Built with ❤️ using **React Native + Expo**.

---

👉 I can also write you a **short GitHub repo description**:

> **JTimer – A modern stopwatch app with lap support, animations, and sleek dark UI. Built with React Native & Expo.**

---
