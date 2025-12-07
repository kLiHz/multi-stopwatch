// Utilities for formatting ms to hh:mm:ss.sss etc.

export function formatMs(ms: number): string {
  const totalMs = Math.max(0, Math.floor(ms));
  const hours = Math.floor(totalMs / 3600000);
  const minutes = Math.floor((totalMs % 3600000) / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const remMs = totalMs % 1000;

  const hh = hours > 0 ? String(hours).padStart(2, "0") + ":" : "";
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const ms3 = String(remMs).padStart(3, "0");

  return `${hh}${mm}:${ss}.${ms3}`;
}