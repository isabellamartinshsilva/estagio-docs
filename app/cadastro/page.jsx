"use client";

// TELA DE ANDRÉ — Cadastro (criar conta)
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayout from "@/components/AuthLayout";
import { useAuthStore, mensagemDeErro } from "@/store/useAuthStore";

// Os 3 lados da plataforma
const PERFIS = ["Estagiário", "Empresa", "Instituição de Ensino"];

export default function CadastroPage() {
  const router = useRouter();
  const cadastrar = useAuthStore((s) => s.cadastrar);

  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmar: "",
    perfil: PERFIS[0],
  });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  function alterar(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  function validar() {
    if (!form.nome.trim() || !form.email.trim() || !form.senha) {
      return "Preencha todos os campos.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return "Digite um e-mail válido.";
    if (form.senha.length < 6) return "A senha precisa ter pelo menos 6 caracteres.";
    if (form.senha !== form.confirmar) return "As senhas não são iguais.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const problema = validar();
    setErro(problema);
    if (problema) return;

    setEnviando(true);
    try {
      await cadastrar(form); // o Parse já deixa o usuário logado depois do cadastro
      router.push("/dashboard");
    } catch (err) {
      setErro(mensagemDeErro(err));
      setEnviando(false);
    }
  }

  return (
    <AuthLayout titulo="Criar conta" subtitulo="Leva menos de um minuto.">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="nome" className="label">Nome completo</label>
          <input
            id="nome"
            className="input"
            autoComplete="name"
            placeholder="Seu nome"
            value={form.nome}
            onChange={(e) => alterar("nome", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="email" className="label">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="input"
            placeholder="voce@email.com"
            value={form.email}
            onChange={(e) => alterar("email", e.target.value)}
          />
        </div>

        <div>
          <p className="label">Eu sou</p>
          <div className="grid grid-cols-3 gap-2">
            {PERFIS.map((perfil) => (
              <button
                key={perfil}
                type="button"
                onClick={() => alterar("perfil", perfil)}
                className={`rounded-xl border px-2 py-2.5 text-xs font-medium transition cursor-pointer ${
                  form.perfil === perfil
                    ? "border-tinta bg-tinta text-white"
                    : "border-linha bg-white text-suave hover:border-tinta/40"
                }`}
              >
                {perfil}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="senha" className="label">Senha</label>
            <input
              id="senha"
              type="password"
              autoComplete="new-password"
              className="input"
              placeholder="Mín. 6 caracteres"
              value={form.senha}
              onChange={(e) => alterar("senha", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="confirmar" className="label">Confirmar</label>
            <input
              id="confirmar"
              type="password"
              autoComplete="new-password"
              className="input"
              placeholder="Repita a senha"
              value={form.confirmar}
              onChange={(e) => alterar("confirmar", e.target.value)}
            />
          </div>
        </div>

        {erro && (
          <p role="alert" className="rounded-xl bg-empresa px-4 py-3 text-sm text-empresa-forte">
            {erro}
          </p>
        )}

        <button type="submit" disabled={enviando} className="btn-primario w-full !py-3">
          {enviando ? "Criando conta..." : "Criar conta"}
        </button>
      </form>

      <p className="mt-8 text-sm text-suave">
        Já tem conta?{" "}
        <Link href="/login" className="text-tinta underline underline-offset-4">Entrar</Link>
      </p>
    </AuthLayout>
  );
}
