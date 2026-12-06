import type { MinuteSecond, MusicLocation } from "../types/music";

export function getListeningUrl(location: Pick<MusicLocation, "musicUrl" | "time">, time: MinuteSecond = location.time[0]): string {
  const [minutes, seconds] = time.split(":").map(Number);
  const url = new URL(location.musicUrl);
  url.searchParams.set("t", `${minutes * 60 + seconds}s`);
  return url.toString();
}
