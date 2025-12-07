import React from "react";
import {
  Plus,
  Play,
  Square,
  Layout,
  Globe,
  Moon,
  Sun,
  Monitor
} from "lucide-react";
import { Lang, t } from "../i18n";

type Props = {
  lang: Lang;
  onAdd: () => void;
  onStartAll: () => void;
  onStopAll: () => void;
  layout: "compact" | "card";
  setLayout: (l: "compact" | "card") => void;
  theme: "auto" | "light" | "dark";
  setTheme: (s: "auto" | "light" | "dark") => void;
  setLang: (l: Lang) => void;
};

export default function Controls({
  lang,
  onAdd,
  onStartAll,
  onStopAll,
  layout,
  setLayout,
  theme,
  setTheme,
  setLang
}: Props) {
  return (
    <div className="controls">
      <div className="controls-left">
        <button className="btn-primary" onClick={onAdd} title={t(lang, "add_timer")}>
          <Plus size={18} />
          <span>{t(lang, "add_timer")}</span>
        </button>
        <button className="btn-secondary" onClick={onStartAll} title={t(lang, "start_all")}>
          <Play size={18} />
          <span>{t(lang, "start_all")}</span>
        </button>
        <button className="btn-secondary" onClick={onStopAll} title={t(lang, "stop_all")}>
          <Square size={18} />
          <span>{t(lang, "stop_all")}</span>
        </button>
      </div>

      <div className="controls-right">
        <div className="control-group">
          <label title={t(lang, "layout")}>
            <Layout size={16} />
          </label>
          <select
            value={layout}
            onChange={(e) => setLayout(e.target.value as any)}
            aria-label={t(lang, "layout")}
          >
            <option value="compact">{t(lang, "layout_compact")}</option>
            <option value="card">{t(lang, "layout_card")}</option>
          </select>
        </div>

        <div className="control-group">
          <label title={t(lang, "language")}>
            <Globe size={16} />
          </label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            aria-label={t(lang, "language")}
          >
            <option value="en">English</option>
            <option value="ja">日本語</option>
          </select>
        </div>

        <div className="control-group">
          <label title={t(lang, "theme")}>
            {theme === "auto" && <Monitor size={16} />}
            {theme === "light" && <Sun size={16} />}
            {theme === "dark" && <Moon size={16} />}
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as any)}
            aria-label={t(lang, "theme")}
          >
            <option value="auto">{t(lang, "theme_auto")}</option>
            <option value="light">{t(lang, "theme_light")}</option>
            <option value="dark">{t(lang, "theme_dark")}</option>
          </select>
        </div>
      </div>
    </div>
  );
}