
const TOKEN_KEY = "fiecfy_token";
const USER_KEY = "fiecfy_user";

// Salva o token e os dados do usuário
export function salvarSessao(token, user) {
  if (!token) {
    throw new Error("Token de autenticação não recebido.");
  }

  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user ?? null));
}

// Recupera o token salvo
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Recupera os dados do usuário
export function getUsuario() {
  const usuario = localStorage.getItem(USER_KEY);

  return usuario ? JSON.parse(usuario) : null;
}

// Encerra a sessão
export function sair() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
