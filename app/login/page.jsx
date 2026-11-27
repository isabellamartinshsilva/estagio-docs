"use client";

// TELA DE ANDRÉ — apague o <EmConstrucao /> quando começar a implementar.
import Link from "next/link";
import AuthLayout from "@/components/AuthLayout";
import EmConstrucao from "@/components/EmConstrucao";

export default function LoginPage() {
  return (
    <AuthLayout titulo="Entrar" subtitulo="Que bom ter você de volta.">
      <EmConstrucao
        responsavel="André"
        tarefas={["Formulário de e-mail e senha (classes: label, input, btn-primario)", "Parse.User.logIn(email, senha)", "Salvar o usuário no Zustand com setUsuario({ id, nome, email })", "Mandar para /dashboard depois de entrar"]}
      />
      <div className="mt-8 flex justify-between text-sm">
        <Link href="/cadastro" className="underline underline-offset-4">Criar conta</Link>
        <Link href="/esqueci-senha" className="text-suave hover:text-tinta">Esqueci minha senha</Link>
      </div>
    </AuthLayout>
  );
}
