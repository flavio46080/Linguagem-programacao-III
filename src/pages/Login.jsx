import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { getToken, salvarSessao } from "../services/auth";
import { mensagemDeErro } from "../utils/erros";
import Input from "../components/Input";
import GradientButton from "../components/GradientButton";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  // quem já está logado não precisa ver o login
  if (getToken()) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault(); // impede o refresh da página
    setCarregando(true);

    try {
      const response = await api.post("/login", { email, password });
      const token = response.data.token;

      if (!token) throw new Error("A API não devolveu o token");

      salvarSessao(token, response.data.user);
      toast.success("Login realizado com sucesso!");
      navigate("/");
    } catch (error) {
      toast.error(mensagemDeErro(error, "Não foi possível entrar. Tente novamente."));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-zinc-900 p-8 rounded-xl space-y-4">
        <h1 className="text-2xl font-bold text-center">
          Entrar no <span className="text-green-500">FIECfy</span>
        </h1>

        <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Senha" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <GradientButton type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </GradientButton>

        <p className="text-sm text-zinc-400 text-center">
          Não tem conta?{" "}
          <Link to="/register" className="text-green-500 hover:underline">
            Cadastre-se
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;