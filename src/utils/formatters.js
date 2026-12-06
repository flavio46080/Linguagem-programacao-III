// formata o tempo da musica
export function formatDuration(totalSeconds) {
  const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const sec = String(Math.floor(totalSeconds % 60)).padStart(2, "0");
  return `${min}:${sec}`;
}

// formata as datas
export function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString("pt-BR");
}