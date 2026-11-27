"use client";

// TELA DE ANDRÉ — apague o <EmConstrucao /> quando começar a implementar.
import Link from "next/link";
import AuthLayout from "@/components/AuthLayout";
import EmConstrucao from "@/components/EmConstrucao";

export default function EsqueciSenhaPage() {
  return (
    <AuthLayout titulo="Esqueceu a senha?" subtitulo="Enviaremos um link para o seu e-mail.">
      <EmConstrucao
        responsavel="André"
        tarefas={["Campo de e-mail", "Parse.User.requestPasswordReset(email)", "Mostrar mensagem de sucesso"]}
      />
      <p className="mt-8 text-sm"><Link href="/login" className="underline underline-offset-4">← Voltar para o login</Link></p>
    </AuthLayout>
  );
}
