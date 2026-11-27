"use client";

// TELA DE ANDRÉ — apague o <EmConstrucao /> quando começar a implementar.
import Link from "next/link";
import AuthLayout from "@/components/AuthLayout";
import EmConstrucao from "@/components/EmConstrucao";

export default function CadastroPage() {
  return (
    <AuthLayout titulo="Criar conta" subtitulo="Leva menos de um minuto.">
      <EmConstrucao
        responsavel="André"
        tarefas={["Formulário de nome, e-mail e senha", "new Parse.User() + user.signUp()"]}
      />
      <p className="mt-8 text-sm text-suave">Já tem conta? <Link href="/login" className="text-tinta underline underline-offset-4">Entrar</Link></p>
    </AuthLayout>
  );
}
