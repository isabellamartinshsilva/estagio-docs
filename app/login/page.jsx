"use client";

// TELA DE ANDRÉ — Login
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayout from "@/components/AuthLayout";
import { useAuthStore, mensagemDeErro } from "@/store/useAuthStore";

export default function LoginPage() {
  const router = useRouter();
  const entrar = useAuthStore((s) => s.entrar);

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    if (!email || !senha) {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    setEnviando(true);
    try {
      await entrar(email, senha);
      router.push("/dashboard");
    } catch (err) {
      setErro(mensagemDeErro(err));
      setEnviando(false);
    }
  }

  return (
    <AuthLayout titulo="Entrar" subtitulo="Que bom ter você de volta.">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="email" className="label">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="input"
            placeholder="voce@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="senha" className="label">Senha</label>
          <div className="relative">
            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              autoComplete="current-password"
              className="input pr-20"
              placeholder="Sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-suave hover:text-tinta cursor-pointer"
            >
              {mostrarSenha ? "Ocultar" : "Mostrar"}
            </button>
          </div>
        </div>

        {erro && (
          <p role="alert" className="rounded-xl bg-empresa px-4 py-3 text-sm text-empresa-forte">
            {erro}
          </p>
        )}

        <button type="submit" disabled={enviando} className="btn-primario w-full !py-3">
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <div className="mt-8 flex justify-between text-sm">
        <Link href="/cadastro" className="underline underline-offset-4">Criar conta</Link>
        <Link href="/esqueci-senha" className="text-suave hover:text-tinta">Esqueci minha senha</Link>
      </div>
    </AuthLayout>
  );
}
