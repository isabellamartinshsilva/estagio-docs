"use client";

// TELA DE ANDRÉ — Esqueci minha senha
import Link from "next/link";
import { useState } from "react";
import AuthLayout from "@/components/AuthLayout";
import { useAuthStore, mensagemDeErro } from "@/store/useAuthStore";

export default function EsqueciSenhaPage() {
  const recuperarSenha = useAuthStore((s) => s.recuperarSenha);

  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErro("Digite um e-mail válido.");
      return;
    }

    setEnviando(true);
    try {
      await recuperarSenha(email);
      setEnviado(true);
    } catch (err) {
      setErro(mensagemDeErro(err));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <AuthLayout titulo="Esqueceu a senha?" subtitulo="Enviaremos um link para o seu e-mail.">
      {enviado ? (
        <div className="card !bg-estagio !border-estagio surgir">
          <p className="sobretitulo !text-estagio-forte mb-3">E-mail enviado</p>
          <p className="text-sm">
            Se existir uma conta com <strong>{email.trim().toLowerCase()}</strong>, você vai
            receber um link para criar uma nova senha. Confira também a caixa de spam.
          </p>
          <button
            type="button"
            onClick={() => setEnviado(false)}
            className="mt-5 text-sm text-estagio-forte underline underline-offset-4 cursor-pointer"
          >
            Enviar de novo
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="label">E-mail da conta</label>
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

          {erro && (
            <p role="alert" className="rounded-xl bg-empresa px-4 py-3 text-sm text-empresa-forte">
              {erro}
            </p>
          )}

          <button type="submit" disabled={enviando} className="btn-primario w-full !py-3">
            {enviando ? "Enviando..." : "Enviar link"}
          </button>
        </form>
      )}

      <p className="mt-8 text-sm">
        <Link href="/login" className="underline underline-offset-4">← Voltar para o login</Link>
      </p>
    </AuthLayout>
  );
}
