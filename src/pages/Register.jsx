import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { getToken } from "../services/auth";
import { mensagemDeErro } from "../utils/erros";
import Input from "../components/Input";
import GradientButton from "../components/GradientButton";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  if (getToken()) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== passwordConfirmation) {
      toast.error("As senhas não conferem");
      return;
    }

    setCarregando(true);

    try {
      await api.post("/register", { name, email, password });
      toast.success("Conta criada! Faça login.");
      navigate("/login");
    } catch (error) {
      // mostra o motivo REAL: validação (422), servidor desligado, CORS...
      toast.error(mensagemDeErro(error, "Não foi possível criar a conta."));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-zinc-900 p-8 rounded-xl space-y-4">
        <h1 className="text-2xl font-bold text-center">
          Criar conta no <span className="text-green-500">FIECfy</span>
        </h1>

        <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Senha (mínimo 6 caracteres)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        <Input label="Confirmar senha" type="password" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required />

        <GradientButton type="submit" disabled={carregando}>
          {carregando ? "Criando..." : "Cadastrar"}
        </GradientButton>

        <p className="text-sm text-zinc-400 text-center">
          Já tem conta?{" "}
          <Link to="/login" className="text-green-500 hover:underline">
            Entrar
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;