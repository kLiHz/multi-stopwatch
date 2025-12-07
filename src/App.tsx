import React, { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Timer } from "./types";
import Controls from "./components/Controls";
import TimerItem from "./components/TimerItem";
import { v4 as uuidv4 } from "./uuid";
import { Lang, t } from "./i18n";

/**
 * uuid helper: tiny inline implementation for demo since we didn't add uuid package.
 * We'll provide a small function in /src/uuid.ts
 */

type Settings = {
  layout: "compact" | "card";
  lang: Lang;
  theme: "auto" | "light" | "dark";
};

const TIMERS_KEY = "multi-stopwatch.timers";
const SETTINGS_KEY = "multi-stopwatch.settings";

function loadTimers(): Timer[] {
  try {
    const raw = localStorage.getItem(TIMERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Timer[];
    return parsed.map((t) => ({
      id: t.id,
      name: t.name ?? null,
      accumulatedMs: t.accumulatedMs ?? 0,
      running: !!t.running,
      startTimeMs: t.startTimeMs ?? null,
      createdAt: t.createdAt ?? Date.now()
    }));
  } catch {
    return [];
  }
}

function saveTimers(timers: Timer[]) {
  localStorage.setItem(TIMERS_KEY, JSON.stringify(timers));
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw)
      return { layout: "card", lang: "en", theme: "auto" };
    return JSON.parse(raw) as Settings;
  } catch {
    return { layout: "card", lang: "en", theme: "auto" };
  }
}

function saveSettings(s: Settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

// update theme according to setting
function applyTheme(theme: Settings["theme"]) {
  if (theme === "auto") {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
    document.documentElement.setAttribute(
      "data-theme",
      prefersDark.matches ? "dark" : "light"
    );
    // listen for changes
    prefersDark.onchange = (e) => {
      document.documentElement.setAttribute(
        "data-theme",
        e.matches ? "dark" : "light"
      );
    };
  } else {
    document.documentElement.setAttribute(
      "data-theme",
      theme === "dark" ? "dark" : "light"
    );
  }
}

export default function App() {
  const [timers, setTimers] = useState<Timer[]>(() => loadTimers());
  const [settings, setSettings] = useState<Settings>(() => loadSettings());

  useEffect(() => applyTheme(settings.theme), [settings.theme]);

  useEffect(() => saveTimers(timers), [timers]);
  useEffect(() => saveSettings(settings), [settings]);

  const lang = settings.lang;

  const addTimer = () => {
    const t: Timer = {
      id: uuidv4(),
      name: null,
      accumulatedMs: 0,
      running: false,
      startTimeMs: null,
      createdAt: Date.now()
    };
    setTimers((s) => [t, ...s]);
  };

  const toggleTimer = (id: string) => {
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (t.running) {
          // stop
          const now = Date.now();
          const added = now - (t.startTimeMs ?? now);
          return {
            ...t,
            running: false,
            startTimeMs: null,
            accumulatedMs: t.accumulatedMs + added
          };
        } else {
          // start
          return { ...t, running: true, startTimeMs: Date.now() };
        }
      })
    );
  };

  const resetTimer = (id: string) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, accumulatedMs: 0, running: false, startTimeMs: null }
          : t
      )
    );
  };

  const deleteTimer = (id: string) => {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  };

  const renameTimer = (id: string, name: string | null) => {
    setTimers((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
  };

  const startAll = () => {
    const now = Date.now();
    setTimers((prev) =>
      prev.map((t) =>
        t.running
          ? t
          : {
              ...t,
              running: true,
              startTimeMs: now
            }
      )
    );
  };

  const stopAll = () => {
    const now = Date.now();
    setTimers((prev) =>
      prev.map((t) =>
        t.running
          ? {
              ...t,
              running: false,
              startTimeMs: null,
              accumulatedMs: t.accumulatedMs + (now - (t.startTimeMs ?? now))
            }
          : t
      )
    );
  };

  const setLayout = (layout: Settings["layout"]) =>
    setSettings((s) => ({ ...s, layout }));

  const setLang = (lang: Settings["lang"]) =>
    setSettings((s) => ({ ...s, lang }));

  const setTheme = (theme: Settings["theme"]) =>
    setSettings((s) => ({ ...s, theme }));

  // derived to speed rendering decisions
  const anyRunning = useMemo(() => timers.some((t) => t.running), [timers]);

  return (
    <div className="app">
      <header>
        <h1>{t(lang, "app_title")}</h1>
        <div className="subtitle">{t(lang, "persisted_notice")}</div>
      </header>

      <Controls
        lang={lang}
        onStartAll={startAll}
        onStopAll={stopAll}
        layout={settings.layout}
        setLayout={setLayout}
        theme={settings.theme}
        setTheme={setTheme}
        setLang={setLang}
      />

      <main>
          <div
            className={`timers-list ${
              settings.layout === "compact" ? "compact" : "card"
            }`}
          >
            {timers.map((timer) => (
              <TimerItem
                key={timer.id}
                timer={timer}
                lang={lang}
                layout={settings.layout}
                onToggle={toggleTimer}
                onReset={resetTimer}
                onDelete={deleteTimer}
                onRename={renameTimer}
              />
            ))}
            <button className="btn-primary" onClick={addTimer} title={t(lang, "add_timer")}>
              <Plus size={18} />
              <span>{t(lang, "add_timer")}</span>
            </button>
          </div>
      </main>

      <footer>
        <div>
          {anyRunning ? (
            <span className="running-indicator">● running</span>
          ) : (
            <span>● idle</span>
          )}
        </div>
      </footer>
    </div>
  );
}