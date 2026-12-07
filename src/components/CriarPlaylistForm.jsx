import { useState } from "react";
import { toast } from "react-toastify";
import Input from "./Input";
import GradientButton from "./GradientButton";
import { mensagemDeErro } from "../utils/erros";

// Formulário controlado para criar playlist. "aoCriar" recebe { nome, descricao }.
function CriarPlaylistForm({ aoCriar, aoConcluir }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    setSalvando(true);

    try {
      const nova = await aoCriar({
        nome: nome.trim(),
        descricao: descricao.trim(),
      });
      toast.success("Playlist criada!");
      setNome("");
      setDescricao("");
      aoConcluir?.(nova);
    } catch (error) {
      toast.error(mensagemDeErro(error, "Não foi possível criar a playlist."));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 bg-zinc-800 p-4 rounded-xl"
    >
      <Input
        label="Nome da playlist"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
        maxLength={255}
      />
      <Input
        label="Descrição (opcional)"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        maxLength={500}
      />
      <GradientButton type="submit" disabled={salvando || nome.trim() === ""}>
        {salvando ? "Criando..." : "Criar playlist"}
      </GradientButton>
    </form>
  );
}

export default CriarPlaylistForm;
