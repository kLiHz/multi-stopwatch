import React from "react";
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
        <button onClick={onAdd}>{t(lang, "add_timer")}</button>
        <button onClick={onStartAll}>{t(lang, "start_all")}</button>
        <button onClick={onStopAll}>{t(lang, "stop_all")}</button>
      </div>

      <div className="controls-right">
        <label>
          {t(lang, "layout")}:{" "}
          <select
            value={layout}
            onChange={(e) => setLayout(e.target.value as any)}
          >
            <option value="compact">{t(lang, "layout_compact")}</option>
            <option value="card">{t(lang, "layout_card")}</option>
          </select>
        </label>

        <label>
          {t(lang, "language")}:{" "}
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
          >
            <option value="en">English</option>
            <option value="ja">日本語</option>
          </select>
        </label>

        <label>
          {t(lang, "theme")}:{" "}
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as any)}
          >
            <option value="auto">{t(lang, "theme_auto")}</option>
            <option value="light">{t(lang, "theme_light")}</option>
            <option value="dark">{t(lang, "theme_dark")}</option>
          </select>
        </label>
      </div>
    </div>
  );
}