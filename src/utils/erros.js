// Transforma qualquer erro do Axios em uma frase amigável para o toast.
export function mensagemDeErro(
  error,
  padrao = "Algo deu errado. Tente novamente.",
) {
  if (error?.code === "ECONNABORTED") {
    return "O servidor demorou demais para responder.";
  }

  // sem response = o servidor nem respondeu (desligado, URL errada, CORS bloqueou)
  if (!error?.response) {
    return "Não foi possível conectar ao servidor. Verifique se a API está ligada.";
  }

  const data = error.response.data;

  // erros de validação do Laravel (422): pega a primeira mensagem
  if (data?.errors) {
    return Object.values(data.errors)[0][0];
  }

  // mensagens que a nossa API escreveu (401, 404, 502...). Erros 500 mostram o texto padrão.
  if (data?.message && error.response.status !== 500) {
    return data.message;
  }

  return padrao;
}
