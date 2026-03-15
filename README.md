# 🍅 Pomodoro Timer

A Pomodoro timer that lives in your browser's new tab page. Built with React, TypeScript, and Vite — packaged as a Chrome extension.

## Features

- **Live clock & greeting** — shows the current time and a contextual greeting (Good morning / afternoon / evening)
- **Search bar** — search Google, DuckDuckGo, or Bing directly from the new tab; click the engine badge to cycle
- **Pomodoro timer** — Work, Short Break, and Long Break modes with a circular progress ring
- **Session tracking** — dot indicators showing progress through the current Pomodoro cycle
- **Task list** — add tasks with estimated Pomodoro counts, mark them done, assign one as the active focus
- **Stats** — daily chart and streak tracking accessible via the header
- **Settings** — configurable durations, auto-start breaks/work, sound notifications
- **Dark mode** — follows system preference
- **Keyboard shortcuts** — `Space` start/pause, `R` reset, `1/2/3` switch mode

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 3
- Zustand 5 (state management)
- Chrome Extension Manifest V3

## Development

```bash
npm install
npm run dev
```

## Build & Install as Chrome Extension

```bash
npm run build
```

Then in Chrome:
1. Go to `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select the `dist/` folder

The extension overrides the new tab page.

## Project Structure

```
src/
  components/
    layout/       # GreetingClock, TabNav
    timer/        # TimerCircle, TimerDisplay, TimerControls, ModeSelector, SessionIndicator
    tasks/        # TaskList, TaskItem, TaskForm
    stats/        # StatsPanel, DailyChart, TaskStats
    settings/     # SettingsPanel
  hooks/          # useTimer, useKeyboardShortcuts
  store/          # Zustand stores (timer, task, settings, stats)
  utils/          # time formatting helpers
  types/          # shared types and constants
```
