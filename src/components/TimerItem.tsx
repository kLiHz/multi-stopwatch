import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Trash2, Edit2, Check, X } from "lucide-react";
import { Timer } from "../types";
import { formatMs } from "../utils/time";
import { Lang, t } from "../i18n";

type Props = {
  timer: Timer;
  lang: Lang;
  layout: "compact" | "card";
  onToggle: (id: string) => void;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string | null) => void;
};

export default function TimerItem({
  timer,
  lang,
  layout,
  onToggle,
  onReset,
  onDelete,
  onRename
}: Props) {
  const [now, setNow] = useState(Date.now());
  const rafRef = useRef<number | null>(null);

  // Update display via requestAnimationFrame for accuracy. Not using setInterval.
  useEffect(() => {
    function loop() {
      setNow(Date.now());
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const elapsed = timer.running
    ? timer.accumulatedMs + (now - (timer.startTimeMs ?? now))
    : timer.accumulatedMs;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(timer.name ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(timer.name ?? "");
  }, [timer.name]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleSave = () => {
    const name = draft.trim() === "" ? null : draft.trim();
    onRename(timer.id, name);
    setEditing(false);
  };

  return (
    <div className={`timer-item ${layout === "compact" ? "compact" : "card"}`}>
      <div className="timer-left">
        {editing ? (
          <input
            ref={inputRef}
            className="name-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSave();
              } else if (e.key === "Escape") {
                setDraft(timer.name ?? "");
                setEditing(false);
              }
            }}
            autoFocus
          />
        ) : (
          <div
            className="timer-name"
            title={t(lang, "edit_name")}
            onClick={() => setEditing(true)}
          >
            {timer.name == null || timer.name === ""
              ? t(lang, "rename_placeholder")
              : timer.name}
            <Edit2 size={14} className="edit-icon" />
          </div>
        )}

        <div className="timer-elapsed">{formatMs(elapsed)}</div>
      </div>

      <div className="timer-right">
        <button
          className={`icon-btn ${timer.running ? "btn-pause" : "btn-play"}`}
          onClick={() => onToggle(timer.id)}
          title={timer.running ? t(lang, "stop") : t(lang, "start")}
        >
          {timer.running ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          className="icon-btn btn-reset"
          onClick={() => onReset(timer.id)}
          title={t(lang, "reset")}
        >
          <RotateCcw size={18} />
        </button>
        <button
          className="icon-btn btn-delete"
          onClick={() => onDelete(timer.id)}
          title={t(lang, "delete")}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}