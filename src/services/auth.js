export function salvarSessao(token, user) {
  localStorage.setItem("token", token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
}

export function sair() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getUsuario() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}