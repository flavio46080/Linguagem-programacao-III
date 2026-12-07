// 215 -> "03:35"
export function formatDuration(totalSeconds) {
  const total = Number(totalSeconds);
  if (!Number.isFinite(total) || total < 0) return "00:00";

  const min = String(Math.floor(total / 60)).padStart(2, "0");
  const sec = String(Math.floor(total % 60)).padStart(2, "0");
  return `${min}:${sec}`;
}

// "2026-12-02T19:50:00.000000Z" -> "02/12/2026"
export function formatDate(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toLocaleDateString("pt-BR");
}