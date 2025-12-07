export type Timer = {
  id: string;
  // name is optional — null/undefined means "unnamed" at the data level
  name?: string | null;
  accumulatedMs: number; // total elapsed milliseconds when not running
  running: boolean;
  // startTimeMs is set when running: epoch millis when it was started
  startTimeMs?: number | null;
  createdAt: number;
};