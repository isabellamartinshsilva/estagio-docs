"use client";

// PROTEÇÃO DE ROTAS — responsável: André
// Quem não está logado só pode ver login, cadastro e esqueci minha senha.
// Quem já está logado e abre o login vai direto para o dashboard.
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { SEM_NAVBAR } from "./Navbar";

export default function ProtecaoDeRota({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const usuario = useAuthStore((s) => s.usuario);
  const sincronizar = useAuthStore((s) => s.sincronizar);
  const [pronto, setPronto] = useState(false);

  const paginaPublica = SEM_NAVBAR.includes(pathname);

  // Na primeira vez, confere com o Parse se a sessão ainda é válida
  useEffect(() => {
    sincronizar();
    setPronto(true);
  }, [sincronizar]);

  useEffect(() => {
    if (!pronto) return;
    if (!usuario && !paginaPublica) router.replace("/login");
    if (usuario && paginaPublica) router.replace("/dashboard");
  }, [pronto, usuario, paginaPublica, router]);

  // Enquanto confere (ou enquanto redireciona), mostra um carregando discreto
  const vaiRedirecionar = (!usuario && !paginaPublica) || (usuario && paginaPublica);
  if (!pronto || vaiRedirecionar) {
    return (
      <div className="min-h-screen grid place-items-center">
        <p className="font-serif text-3xl text-suave animate-pulse">
          Estágio<span className="italic">Docs</span>
        </p>
      </div>
    );
  }

  return children;
}
